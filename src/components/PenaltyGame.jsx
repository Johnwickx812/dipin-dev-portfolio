import { useCallback, useEffect, useRef, useState } from 'react';
import SectionHeading from './SectionHeading';
import { useSmoothScroll } from '../context/smoothScroll';

const DIFFICULTIES = {
  amateur: {
    label: 'Amateur',
    keeperSpeed: 2.2,
    saveRadius: 0.145,
    smartBias: 0.25,
    powerSpeed: 1.15,
  },
  pro: {
    label: 'Pro',
    keeperSpeed: 3.3,
    saveRadius: 0.175,
    smartBias: 0.45,
    powerSpeed: 1.55,
  },
  worldclass: {
    label: 'World Class',
    keeperSpeed: 4.5,
    saveRadius: 0.205,
    smartBias: 0.68,
    powerSpeed: 2.0,
  },
};

const TOTAL_KICKS = 5;

const QUICK_ZONES = [
  { id: 'tl', label: 'Top L', x: -0.72, y: 0.78 },
  { id: 'tc', label: 'Top C', x: 0, y: 0.8 },
  { id: 'tr', label: 'Top R', x: 0.72, y: 0.78 },
  { id: 'bl', label: 'Low L', x: -0.74, y: 0.24 },
  { id: 'bc', label: 'Low C', x: 0, y: 0.24 },
  { id: 'br', label: 'Low R', x: 0.74, y: 0.24 },
];

const PenaltyGame = () => {
  const canvasRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  const [difficulty, setDifficulty] = useState('pro');
  const [phase, setPhase] = useState('aim'); // 'aim' | 'charging' | 'flight' | 'result' | 'finished'
  const [aim, setAim] = useState({ x: 0.35, y: 0.62 }); // x in [-1, 1], y in [0.1, 0.95]
  const [power, setPower] = useState(0);
  const [kicks, setKicks] = useState([]); // Array<'goal' | 'saved' | 'miss'>
  const [goals, setGoals] = useState(0);
  const [saves, setSaves] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(localStorage.getItem('dipin_penalty_best') || 0);
    } catch {
      return 0;
    }
  });
  const [banner, setBanner] = useState({
    title: 'STEP UP TO THE SPOT',
    sub: 'Aim inside the goal, hold SHOOT to set power, and release to strike.',
    tone: 'neutral',
  });

  // Mutable animation state inside RAF loop
  const simRef = useRef({
    aim: { x: 0.35, y: 0.62 },
    phase: 'aim',
    power: 0,
    powerDir: 1,
    flightTime: 0,
    flightDuration: 0.56,
    shotStart: { x: 0, y: 0 },
    shotTarget: { x: 0.35, y: 0.62 },
    shotPower: 0.7,
    ballSpin: 0,
    keeperX: 0,
    keeperY: 0.25,
    keeperTargetX: 0,
    keeperTargetY: 0.25,
    keeperIdlePhase: 0,
    netRipple: 0,
    outcome: null,
  });

  useEffect(() => {
    simRef.current.aim = aim;
  }, [aim]);

  const diffRef = useRef(difficulty);
  useEffect(() => {
    diffRef.current = difficulty;
  }, [difficulty]);

  const resolveShot = useCallback(
    (outcome, reasonTitle, reasonSub) => {
      setKicks((prev) => {
        const next = [...prev, outcome];
        const nextGoals = next.filter((k) => k === 'goal').length;
        const nextSaves = next.length - nextGoals;
        setGoals(nextGoals);
        setSaves(nextSaves);

        if (outcome === 'goal') {
          setStreak((s) => {
            const updated = s + 1;
            setBestScore((b) => {
              const high = Math.max(b, nextGoals);
              try {
                localStorage.setItem('dipin_penalty_best', String(high));
              } catch {
                // ignore storage errors
              }
              return high;
            });
            return updated;
          });
        } else {
          setStreak(0);
        }

        const isDone = next.length >= TOTAL_KICKS;
        setPhase(isDone ? 'finished' : 'result');
        setBanner({
          title: isDone
            ? nextGoals >= 3
              ? `FULL TIME — YOU WIN ${nextGoals}/${TOTAL_KICKS}!`
              : `FULL TIME — ${nextGoals}/${TOTAL_KICKS} SCORED`
            : reasonTitle,
          sub: isDone
            ? 'Hit Play Again for another 5-kick shootout or switch difficulty.'
            : reasonSub,
          tone: outcome === 'goal' ? 'goal' : 'miss',
        });

        return next;
      });
    },
    []
  );

  const launchShot = useCallback(
    (shotPowerValue) => {
      if (simRef.current.phase !== 'charging' && simRef.current.phase !== 'aim') return;
      const cfg = DIFFICULTIES[diffRef.current];
      const clampedPower = Math.max(0.18, Math.min(1, shotPowerValue));

      // Overpower (> 0.91) lifts shot high toward/over crossbar
      const overLift = clampedPower > 0.91 ? (clampedPower - 0.91) * 3.1 : 0;
      const underDrop = clampedPower < 0.3 ? (0.3 - clampedPower) * 0.45 : 0;
      const targetX = simRef.current.aim.x;
      const targetY = Math.max(0.08, simRef.current.aim.y + overLift - underDrop);

      // Keeper decision: blends smart read with random guess
      const readSmart = Math.random() < cfg.smartBias;
      const guessX = readSmart
        ? targetX * (0.75 + Math.random() * 0.35)
        : (Math.random() * 2 - 1) * 0.85;
      const guessY = readSmart ? Math.min(0.85, targetY) : 0.25 + Math.random() * 0.55;

      // Check outcome deterministically at arrival
      const outWide = Math.abs(targetX) > 0.98;
      const outHigh = targetY > 0.98;
      const hitPost = Math.abs(Math.abs(targetX) - 0.96) < 0.045 && targetY <= 0.98;
      const hitBar = Math.abs(targetY - 0.96) < 0.045 && Math.abs(targetX) <= 0.98;

      let outcome = 'goal';
      let title = 'GOAL! CLINICAL FINISH';
      let sub = 'Placed beyond the keeper into the net.';

      if (outWide || outHigh) {
        outcome = 'miss';
        title = outHigh ? 'OVER THE BAR!' : 'WIDE OF THE POST!';
        sub = 'Too much power shifted the trajectory off target.';
      } else if (hitPost || hitBar) {
        outcome = 'miss';
        title = hitBar ? 'OFF THE CROSSBAR!' : 'OFF THE POST!';
        sub = 'Inches away — struck the woodwork.';
      } else {
        const distToKeeper = Math.hypot(targetX - guessX, targetY - guessY);
        const speedPenalty = clampedPower > 0.65 && clampedPower <= 0.9 ? 0.025 : 0;
        if (distToKeeper < cfg.saveRadius - speedPenalty) {
          outcome = 'saved';
          title = 'SAVED BY THE KEEPER!';
          sub = 'The goalkeeper read your placement and parried it away.';
        } else if (Math.abs(targetX) > 0.68 && targetY > 0.68) {
          title = 'TOP BIN! UNSTOPPABLE';
          sub = 'Stuck right into the upper corner.';
        }
      }

      simRef.current.phase = 'flight';
      simRef.current.flightTime = 0;
      simRef.current.flightDuration = prefersReducedMotion
        ? 0.15
        : Math.max(0.36, 0.64 - clampedPower * 0.22);
      simRef.current.shotStart = { x: 0, y: 0 };
      simRef.current.shotTarget = { x: targetX, y: targetY };
      simRef.current.shotPower = clampedPower;
      simRef.current.keeperTargetX = Math.max(-0.88, Math.min(0.88, guessX));
      simRef.current.keeperTargetY = Math.max(0.18, Math.min(0.85, guessY));
      simRef.current.outcome = { outcome, title, sub };
      setPhase('flight');
      setBanner({ title: 'STRIKE!', sub: 'Ball in flight...', tone: 'neutral' });
    },
    [prefersReducedMotion]
  );

  const startCharge = useCallback(() => {
    if (simRef.current.phase !== 'aim') return;
    simRef.current.phase = 'charging';
    simRef.current.power = 0.2;
    simRef.current.powerDir = 1;
    setPhase('charging');
  }, []);

  const releaseCharge = useCallback(() => {
    if (simRef.current.phase !== 'charging') return;
    launchShot(simRef.current.power);
  }, [launchShot]);

  const nextKick = useCallback(() => {
    simRef.current.phase = 'aim';
    simRef.current.power = 0;
    simRef.current.keeperX = 0;
    simRef.current.keeperY = 0.25;
    simRef.current.netRipple = 0;
    simRef.current.outcome = null;
    setPower(0);
    setPhase('aim');
    setBanner({
      title: 'STEP UP TO THE SPOT',
      sub: 'Pick your corner and hold SHOOT to strike.',
      tone: 'neutral',
    });
  }, []);

  const resetMatch = useCallback((newDifficulty) => {
    if (newDifficulty) {
      setDifficulty(newDifficulty);
    }
    simRef.current.phase = 'aim';
    simRef.current.power = 0;
    simRef.current.keeperX = 0;
    simRef.current.keeperY = 0.25;
    simRef.current.netRipple = 0;
    simRef.current.outcome = null;
    setKicks([]);
    setGoals(0);
    setSaves(0);
    setStreak(0);
    setPower(0);
    setPhase('aim');
    setBanner({
      title: 'NEW SHOOTOUT',
      sub: '5 kicks to beat the keeper. Aim and hold SHOOT.',
      tone: 'neutral',
    });
  }, []);

  // Keyboard support (Arrows/WASD to aim, Space to charge & release, Enter for next kick)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        if (simRef.current.phase === 'aim') {
          setAim((prev) => ({ ...prev, x: Math.max(-0.92, prev.x - 0.12) }));
        }
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        if (simRef.current.phase === 'aim') {
          setAim((prev) => ({ ...prev, x: Math.min(0.92, prev.x + 0.12) }));
        }
      } else if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        if (simRef.current.phase === 'aim') {
          e.preventDefault();
          setAim((prev) => ({ ...prev, y: Math.min(0.92, prev.y + 0.1) }));
        }
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        if (simRef.current.phase === 'aim') {
          e.preventDefault();
          setAim((prev) => ({ ...prev, y: Math.max(0.14, prev.y - 0.1) }));
        }
      } else if (e.code === 'Space' && !e.repeat) {
        if (simRef.current.phase === 'aim') {
          e.preventDefault();
          startCharge();
        } else if (simRef.current.phase === 'result') {
          e.preventDefault();
          nextKick();
        }
      }
    };

    const handleKeyUp = (e) => {
      if (e.code === 'Space' && simRef.current.phase === 'charging') {
        e.preventDefault();
        releaseCharge();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [nextKick, releaseCharge, startCharge]);

  // Main Canvas Render & Physics Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const sim = simRef.current;
      const cfg = DIFFICULTIES[diffRef.current];

      // Resize canvas cleanly to container DPR
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(320, Math.floor(rect.width * dpr));
      const targetH = Math.max(220, Math.floor(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const W = canvas.width;
      const H = canvas.height;

      // Update simulation state
      if (sim.phase === 'charging') {
        sim.power += sim.powerDir * cfg.powerSpeed * dt;
        if (sim.power >= 1) {
          sim.power = 1;
          sim.powerDir = -1;
        } else if (sim.power <= 0.18) {
          sim.power = 0.18;
          sim.powerDir = 1;
        }
        setPower(sim.power);
      } else if (sim.phase === 'aim') {
        sim.keeperIdlePhase += dt * cfg.keeperSpeed;
        sim.keeperX = Math.sin(sim.keeperIdlePhase) * 0.28;
        sim.keeperY = 0.28;
      } else if (sim.phase === 'flight') {
        sim.flightTime += dt;
        const p = Math.min(1, sim.flightTime / sim.flightDuration);
        sim.ballSpin += dt * (12 + sim.shotPower * 10);

        // Keeper dives toward predicted spot
        sim.keeperX += (sim.keeperTargetX - sim.keeperX) * Math.min(1, dt * 8.5);
        sim.keeperY += (sim.keeperTargetY - sim.keeperY) * Math.min(1, dt * 8.5);

        if (p >= 1) {
          sim.phase = 'result';
          if (sim.outcome?.outcome === 'goal') {
            sim.netRipple = 1;
          }
          if (sim.outcome) {
            resolveShot(sim.outcome.outcome, sim.outcome.title, sim.outcome.sub);
          }
        }
      } else if (sim.netRipple > 0) {
        sim.netRipple = Math.max(0, sim.netRipple - dt * 1.4);
      }

      // Draw Pitch & Stadium Backdrop
      ctx.clearRect(0, 0, W, H);

      const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.56);
      skyGrad.addColorStop(0, '#07090c');
      skyGrad.addColorStop(1, '#0f161b');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H * 0.56);

      // Subtle floodlights
      const drawFloodGlow = (fx, fy, rad) => {
        const g = ctx.createRadialGradient(fx, fy, 2, fx, fy, rad);
        g.addColorStop(0, 'rgba(200, 241, 105, 0.22)');
        g.addColorStop(0.5, 'rgba(200, 241, 105, 0.05)');
        g.addColorStop(1, 'rgba(7, 9, 12, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H * 0.65);
      };
      drawFloodGlow(W * 0.18, H * 0.1, W * 0.25);
      drawFloodGlow(W * 0.82, H * 0.1, W * 0.25);

      // Pitch Turf
      const horizonY = H * 0.52;
      const turfGrad = ctx.createLinearGradient(0, horizonY, 0, H);
      turfGrad.addColorStop(0, '#0c1c14');
      turfGrad.addColorStop(1, '#09130e');
      ctx.fillStyle = turfGrad;
      ctx.fillRect(0, horizonY, W, H - horizonY);

      // Mowed turf perspective bands
      ctx.fillStyle = 'rgba(200, 241, 105, 0.03)';
      for (let i = 0; i < 6; i++) {
        const y0 = horizonY + ((H - horizonY) * i) / 6;
        if (i % 2 === 0) {
          ctx.fillRect(0, y0, W, (H - horizonY) / 6);
        }
      }

      // Penalty Box Chalk Markings
      const goalW = Math.min(W * 0.64, H * 1.15);
      const goalH = goalW * 0.36;
      const goalLeft = (W - goalW) / 2;
      const goalRight = goalLeft + goalW;
      const goalBottom = horizonY + H * 0.03;
      const goalTop = goalBottom - goalH;

      ctx.strokeStyle = 'rgba(243, 244, 239, 0.32)';
      ctx.lineWidth = Math.max(1.5, dpr * 1.3);
      ctx.beginPath();
      ctx.moveTo(0, goalBottom);
      ctx.lineTo(W, goalBottom);
      // Penalty box trapezoid
      ctx.moveTo(goalLeft - goalW * 0.28, goalBottom);
      ctx.lineTo(goalLeft - goalW * 0.56, H * 0.94);
      ctx.lineTo(goalRight + goalW * 0.56, H * 0.94);
      ctx.lineTo(goalRight + goalW * 0.28, goalBottom);
      ctx.stroke();

      // Penalty spot
      const spotX = W * 0.5;
      const spotY = H * 0.84;
      ctx.fillStyle = 'rgba(243, 244, 239, 0.75)';
      ctx.beginPath();
      ctx.ellipse(spotX, spotY + 4 * dpr, 7 * dpr, 3 * dpr, 0, 0, Math.PI * 2);
      ctx.fill();

      // Goal Net Mesh
      const ripple = sim.netRipple * Math.sin(now * 0.025) * 6 * dpr;
      ctx.save();
      ctx.fillStyle = 'rgba(13, 18, 23, 0.55)';
      ctx.fillRect(goalLeft, goalTop, goalW, goalH);

      ctx.strokeStyle = 'rgba(243, 244, 239, 0.14)';
      ctx.lineWidth = Math.max(1, dpr * 0.8);
      const cols = 16;
      const rows = 7;
      for (let c = 1; c < cols; c++) {
        const x = goalLeft + (goalW * c) / cols;
        ctx.beginPath();
        ctx.moveTo(x, goalTop);
        ctx.quadraticCurveTo(x + ripple, goalTop + goalH * 0.5, x, goalBottom);
        ctx.stroke();
      }
      for (let r = 1; r < rows; r++) {
        const y = goalTop + (goalH * r) / rows;
        ctx.beginPath();
        ctx.moveTo(goalLeft, y);
        ctx.quadraticCurveTo(W * 0.5, y + ripple * 0.6, goalRight, y);
        ctx.stroke();
      }
      ctx.restore();

      // Goal Frame (Crossbar + Posts)
      ctx.strokeStyle = '#f3f4ef';
      ctx.lineWidth = Math.max(3, dpr * 3.5);
      ctx.beginPath();
      ctx.moveTo(goalLeft, goalBottom);
      ctx.lineTo(goalLeft, goalTop);
      ctx.lineTo(goalRight, goalTop);
      ctx.lineTo(goalRight, goalBottom);
      ctx.stroke();

      // Goalkeeper Sprite
      const gkX = goalLeft + ((sim.keeperX + 1) / 2) * goalW;
      const gkY = goalBottom - sim.keeperY * goalH;
      const diveTilt = (sim.keeperX - 0) * 0.55;
      const gkScale = goalH * 0.42;

      ctx.save();
      ctx.translate(gkX, gkY);
      ctx.rotate(sim.phase === 'flight' || sim.phase === 'result' ? diveTilt : 0);

      // Keeper shadow on turf
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath();
      ctx.ellipse(0, goalBottom - gkY, gkScale * 0.48, gkScale * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Torso (amber kit with rounded shoulders)
      ctx.fillStyle = '#e5a93c';
      ctx.beginPath();
      ctx.roundRect(-gkScale * 0.24, -gkScale * 0.45, gkScale * 0.48, gkScale * 0.52, gkScale * 0.12);
      ctx.fill();
      // Subtle jersey number "1"
      ctx.fillStyle = '#07090c';
      ctx.font = `700 ${Math.round(gkScale * 0.24)}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('1', 0, -gkScale * 0.19);
      // Head
      ctx.fillStyle = '#f3f4ef';
      ctx.beginPath();
      ctx.arc(0, -gkScale * 0.62, gkScale * 0.15, 0, Math.PI * 2);
      ctx.fill();
      // Outstretched arms + gloves
      ctx.strokeStyle = '#e5a93c';
      ctx.lineCap = 'round';
      ctx.lineWidth = Math.max(2, gkScale * 0.11);
      ctx.beginPath();
      ctx.moveTo(-gkScale * 0.2, -gkScale * 0.34);
      ctx.lineTo(-gkScale * 0.58, -gkScale * 0.56);
      ctx.moveTo(gkScale * 0.2, -gkScale * 0.34);
      ctx.lineTo(gkScale * 0.58, -gkScale * 0.56);
      ctx.stroke();
      // Gloves
      ctx.fillStyle = '#c8f169';
      ctx.beginPath();
      ctx.arc(-gkScale * 0.6, -gkScale * 0.58, gkScale * 0.1, 0, Math.PI * 2);
      ctx.arc(gkScale * 0.6, -gkScale * 0.58, gkScale * 0.1, 0, Math.PI * 2);
      ctx.fill();
      // Legs + boots
      ctx.strokeStyle = '#181e26';
      ctx.lineCap = 'round';
      ctx.lineWidth = Math.max(2, gkScale * 0.13);
      ctx.beginPath();
      ctx.moveTo(-gkScale * 0.11, gkScale * 0.05);
      ctx.lineTo(-gkScale * 0.18, gkScale * 0.48);
      ctx.moveTo(gkScale * 0.11, gkScale * 0.05);
      ctx.lineTo(gkScale * 0.18, gkScale * 0.48);
      ctx.stroke();
      ctx.restore();

      // Aim Reticle (when aiming or charging)
      if (sim.phase === 'aim' || sim.phase === 'charging') {
        const aimPx = goalLeft + ((sim.aim.x + 1) / 2) * goalW;
        const aimPy = goalBottom - sim.aim.y * goalH;
        const rSize = 14 * dpr;

        ctx.save();
        ctx.strokeStyle = '#c8f169';
        ctx.lineWidth = 1.8 * dpr;
        ctx.beginPath();
        ctx.arc(aimPx, aimPy, rSize, 0, Math.PI * 2);
        ctx.moveTo(aimPx - rSize * 1.4, aimPy);
        ctx.lineTo(aimPx + rSize * 1.4, aimPy);
        ctx.moveTo(aimPx, aimPy - rSize * 1.4);
        ctx.lineTo(aimPx, aimPy + rSize * 1.4);
        ctx.stroke();
        ctx.restore();
      }

      // Ball Position & Perspective Scale
      let bx = spotX;
      let by = spotY;
      let bRadius = 19 * dpr;

      if (sim.phase === 'flight' || sim.phase === 'result') {
        const p =
          sim.phase === 'result' ? 1 : Math.min(1, sim.flightTime / sim.flightDuration);
        const ease = 1 - Math.pow(1 - p, 2);
        const destX = goalLeft + ((sim.shotTarget.x + 1) / 2) * goalW;
        const destY = goalBottom - sim.shotTarget.y * goalH;

        // Slight parabolic arc
        const arc = Math.sin(p * Math.PI) * 32 * dpr;
        bx = spotX + (destX - spotX) * ease;
        by = spotY + (destY - spotY) * ease - arc;
        bRadius = (19 - 9 * ease) * dpr;

        // Ground shadow
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath();
        ctx.ellipse(
          bx,
          spotY + (goalBottom - spotY) * ease,
          bRadius * 0.9,
          bRadius * 0.35,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.beginPath();
        ctx.ellipse(bx, by + bRadius * 0.88, bRadius * 0.95, bRadius * 0.35, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Football
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(sim.ballSpin);

      const ballGrad = ctx.createRadialGradient(
        -bRadius * 0.3,
        -bRadius * 0.3,
        bRadius * 0.1,
        0,
        0,
        bRadius
      );
      ballGrad.addColorStop(0, '#ffffff');
      ballGrad.addColorStop(0.75, '#d9ddd4');
      ballGrad.addColorStop(1, '#8c938a');
      ctx.fillStyle = ballGrad;
      ctx.beginPath();
      ctx.arc(0, 0, bRadius, 0, Math.PI * 2);
      ctx.fill();

      // Pentagon patch detail
      ctx.fillStyle = '#12161d';
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
        const px = Math.cos(a) * bRadius * 0.38;
        const py = Math.sin(a) * bRadius * 0.38;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(18, 22, 29, 0.5)';
      ctx.lineWidth = Math.max(1, dpr * 0.9);
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * bRadius * 0.38, Math.sin(a) * bRadius * 0.38);
        ctx.lineTo(Math.cos(a) * bRadius * 0.95, Math.sin(a) * bRadius * 0.95);
        ctx.stroke();
      }
      ctx.restore();

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [resolveShot]);

  // Interactive canvas pointer aim inside the goalmouth
  const handleCanvasPointer = (e) => {
    if (phase !== 'aim') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const xPx = e.clientX - rect.left;
    const yPx = e.clientY - rect.top;

    const W = rect.width;
    const H = rect.height;
    const goalW = Math.min(W * 0.64, H * 1.15);
    const goalH = goalW * 0.36;
    const goalLeft = (W - goalW) / 2;
    const goalBottom = H * 0.52 + H * 0.03;

    const normX = ((xPx - goalLeft) / goalW) * 2 - 1;
    const normY = (goalBottom - yPx) / goalH;

    setAim({
      x: Math.max(-0.96, Math.min(0.96, normX)),
      y: Math.max(0.1, Math.min(0.95, normY)),
    });
  };

  return (
    <section
      id="penalty-game"
      className="py-24 md:py-32 px-5 md:px-10 max-w-7xl mx-auto border-t border-chalk/10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionHeading
          number="07"
          title="Penalty Shootout"
          kicker="Personal Interactive Element"
        />
        <p className="text-muted-chalk text-sm md:text-base max-w-md md:mb-14">
          Test your nerve from 12 yards. Click or tap inside the goal to aim, hold the
          shoot button (or Spacebar) for power, and beat the keeper across 5 kicks.
        </p>
      </div>

      <div className="border border-chalk/15 bg-stadium-charcoal rounded-sm overflow-hidden">
        {/* Top Match Scoreboard Bar */}
        <div className="border-b border-chalk/10 bg-pitch-void/80 px-4 md:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-chalk">
                SCORE
              </span>
              <span className="font-display font-bold text-3xl text-floodlight tabular-nums">
                {goals} <span className="text-chalk/30 text-xl">/ {TOTAL_KICKS}</span>
              </span>
            </div>

            <div className="h-8 w-px bg-chalk/10" />

            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-chalk">
                SAVED / MISSED
              </span>
              <span className="font-display font-bold text-2xl text-chalk tabular-nums">
                {saves}
              </span>
            </div>

            <div className="hidden sm:block h-8 w-px bg-chalk/10" />

            <div className="hidden sm:block">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-chalk">
                STREAK · BEST
              </span>
              <span className="font-mono text-sm text-chalk tabular-nums">
                {streak} <span className="text-muted-chalk">·</span>{' '}
                <span className="text-floodlight">{bestScore}/{TOTAL_KICKS}</span>
              </span>
            </div>
          </div>

          {/* 5-Kick Dot Indicators */}
          <div className="flex items-center gap-2" aria-label="Shootout kick tracker">
            {Array.from({ length: TOTAL_KICKS }).map((_, idx) => {
              const status = kicks[idx];
              return (
                <span
                  key={idx}
                  className={`w-7 h-7 rounded-sm border font-mono text-[11px] flex items-center justify-center transition-colors ${
                    status === 'goal'
                      ? 'bg-floodlight text-pitch-void border-floodlight font-bold'
                      : status === 'saved' || status === 'miss'
                        ? 'bg-tactical-amber/20 text-tactical-amber border-tactical-amber/60 font-bold'
                        : idx === kicks.length
                          ? 'border-chalk/50 text-chalk bg-tunnel-card'
                          : 'border-chalk/12 text-muted-chalk bg-pitch-void/60'
                  }`}
                >
                  {status === 'goal' ? 'G' : status ? 'X' : idx + 1}
                </span>
              );
            })}
          </div>

          {/* Difficulty Selector */}
          <div className="flex items-center gap-1.5">
            {Object.entries(DIFFICULTIES).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                onClick={() => resetMatch(key)}
                className={`font-mono text-[11px] uppercase px-2.5 py-1.5 rounded-sm border transition-colors ${
                  difficulty === key
                    ? 'bg-floodlight text-pitch-void border-floodlight font-semibold'
                    : 'bg-tunnel-card text-muted-chalk border-chalk/12 hover:text-chalk'
                }`}
              >
                {cfg.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Stadium Canvas */}
        <div className="relative w-full aspect-[16/10] md:aspect-[16/8.2] bg-pitch-void select-none">
          <canvas
            ref={canvasRef}
            onPointerDown={handleCanvasPointer}
            onPointerMove={(e) => {
              if (e.buttons === 1) handleCanvasPointer(e);
            }}
            className="w-full h-full block cursor-crosshair touch-none"
          />

          {/* Status Overlay Banner */}
          <div className="absolute top-3 left-3 right-3 md:left-6 md:right-auto pointer-events-none">
            <div
              className={`inline-block px-3.5 py-2 rounded-sm border backdrop-blur-sm ${
                banner.tone === 'goal'
                  ? 'bg-floodlight/15 border-floodlight text-floodlight'
                  : banner.tone === 'miss'
                    ? 'bg-tactical-amber/15 border-tactical-amber text-tactical-amber'
                    : 'bg-pitch-void/80 border-chalk/15 text-chalk'
              }`}
            >
              <p className="font-display font-bold uppercase text-lg md:text-xl leading-none tracking-wide">
                {banner.title}
              </p>
              <p className="font-mono text-[11px] text-chalk/80 mt-1">{banner.sub}</p>
            </div>
          </div>
        </div>

        {/* Controls & Power Meter Bar */}
        <div className="border-t border-chalk/10 bg-pitch-void/90 p-4 md:p-6 grid lg:grid-cols-12 gap-5 items-center">
          {/* Quick Aim Zone Pads (Great for mobile touch) */}
          <div className="lg:col-span-5">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-chalk mb-2">
              TARGET ZONES (TAP OR CLICK GOAL ABOVE)
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {QUICK_ZONES.map((z) => {
                const isSelected =
                  Math.abs(aim.x - z.x) < 0.2 && Math.abs(aim.y - z.y) < 0.2;
                return (
                  <button
                    key={z.id}
                    type="button"
                    disabled={phase !== 'aim'}
                    onClick={() => setAim({ x: z.x, y: z.y })}
                    className={`font-mono text-[11px] py-2 rounded-sm border transition-colors disabled:opacity-50 ${
                      isSelected
                        ? 'border-floodlight bg-floodlight/15 text-floodlight font-semibold'
                        : 'border-chalk/12 bg-tunnel-card text-muted-chalk hover:text-chalk'
                    }`}
                  >
                    {z.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Power Gauge */}
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider mb-2">
              <span className="text-muted-chalk">SHOT POWER METER</span>
              <span className={power > 0.91 ? 'text-tactical-amber' : 'text-floodlight'}>
                {Math.round(power * 100)}% {power > 0.91 ? '(HIGH RISK!)' : ''}
              </span>
            </div>
            <div className="h-4 w-full bg-tunnel-card border border-chalk/15 rounded-sm overflow-hidden relative">
              {/* Sweet spot guide */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-[55%] right-[12%] bg-floodlight/10 border-x border-floodlight/25"
              />
              <div
                className={`h-full transition-none ${
                  power > 0.91 ? 'bg-tactical-amber' : 'bg-floodlight'
                }`}
                style={{ width: `${power * 100}%` }}
              />
            </div>
            <p className="font-mono text-[10px] text-muted-chalk mt-1.5">
              Green zone = driven finish · &gt;91% risks going over the crossbar
            </p>
          </div>

          {/* Strike / Next / Reset Action Buttons */}
          <div className="lg:col-span-3 flex flex-wrap sm:flex-nowrap gap-2.5">
            {(phase === 'aim' || phase === 'charging') && (
              <button
                type="button"
                onPointerDown={startCharge}
                onPointerUp={releaseCharge}
                onPointerLeave={() => {
                  if (phase === 'charging') releaseCharge();
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && phase === 'aim') {
                    launchShot(0.72);
                  }
                }}
                className="w-full py-3.5 px-5 bg-floodlight text-pitch-void font-mono text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-chalk active:scale-[0.98] transition-all touch-none"
              >
                {phase === 'charging' ? 'RELEASE TO SHOOT!' : 'HOLD TO SHOOT'}
              </button>
            )}

            {phase === 'flight' && (
              <button
                type="button"
                disabled
                className="w-full py-3.5 px-5 bg-tunnel-card text-muted-chalk border border-chalk/15 font-mono text-xs uppercase tracking-widest rounded-sm"
              >
                BALL IN FLIGHT...
              </button>
            )}

            {phase === 'result' && (
              <button
                type="button"
                onClick={nextKick}
                className="w-full py-3.5 px-5 bg-floodlight text-pitch-void font-mono text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-chalk transition-colors"
              >
                NEXT KICK ({kicks.length + 1}/{TOTAL_KICKS}) →
              </button>
            )}

            {phase === 'finished' && (
              <button
                type="button"
                onClick={() => resetMatch()}
                className="w-full py-3.5 px-5 bg-floodlight text-pitch-void font-mono text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-chalk transition-colors"
              >
                PLAY AGAIN ↻
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PenaltyGame;
