import { FaTerminal } from 'react-icons/fa';

const EvidenceSlot = ({ label = 'Screenshot / evidence placeholder' }) => (
  <div className="flex min-h-[120px] w-full flex-col items-center justify-center rounded-sm border border-dashed border-chalk/20 bg-pitch-void/60 p-4 text-center transition-colors hover:border-floodlight/50">
    <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-sm bg-tunnel-card text-floodlight">
      <FaTerminal className="h-3.5 w-3.5" />
    </div>
    <p className="font-mono text-xs text-muted-chalk max-w-xs leading-relaxed">{label}</p>
    <span className="mt-2 font-mono text-[10px] uppercase tracking-wider text-floodlight/80 bg-floodlight/10 px-2 py-0.5 rounded-sm">
      Technical Evidence Slot
    </span>
  </div>
);

export default EvidenceSlot;
