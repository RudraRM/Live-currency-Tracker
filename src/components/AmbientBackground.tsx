/** Fixed decorative backdrop: drifting gradient blobs over a faint grid — the Web3 "protocol" atmosphere. */
export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid-fade bg-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="animate-drift absolute left-[-10%] top-[-15%] h-[36rem] w-[36rem] rounded-full bg-flux-violet/25 blur-[120px]" />
      <div
        className="animate-drift absolute bottom-[-20%] right-[-10%] h-[32rem] w-[32rem] rounded-full bg-flux-cyan/20 blur-[120px]"
        style={{ animationDelay: '-9s' }}
      />
      <div
        className="animate-drift absolute left-1/3 top-1/2 h-[24rem] w-[24rem] rounded-full bg-flux-magenta/10 blur-[130px]"
        style={{ animationDelay: '-4s' }}
      />
    </div>
  );
}
