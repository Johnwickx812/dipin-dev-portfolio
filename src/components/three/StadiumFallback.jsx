const StadiumFallback = () => (
  <div
    aria-hidden="true"
    className="absolute inset-0 overflow-hidden bg-pitch-void pointer-events-none"
  >
    <div className="absolute inset-0 pitch-grid-bg opacity-50" />
    <div className="absolute inset-0 stadium-vignette" />
    <svg
      className="absolute right-[-10%] bottom-[-8%] w-[520px] h-[520px] opacity-20"
      viewBox="0 0 200 200"
      fill="none"
    >
      <circle cx="100" cy="100" r="88" stroke="#c8f169" strokeWidth="0.75" strokeDasharray="4 4" />
      <circle cx="100" cy="100" r="56" stroke="#f3f4ef" strokeWidth="0.5" />
      <polygon points="100,62 134,87 121,126 79,126 66,87" stroke="#c8f169" strokeWidth="1" />
    </svg>
  </div>
);

export default StadiumFallback;
