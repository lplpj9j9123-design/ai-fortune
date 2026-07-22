import GoldParticles from "./GoldParticles";
import SmokeLayer from "./SmokeLayer";

export default function MysticalBackground({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050505]">
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(120,0,0,0.45)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute -left-32 top-1/4 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(80,0,0,0.3)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute -right-32 bottom-1/4 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(80,0,0,0.3)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_75%)]" />
      </div>

      <SmokeLayer />
      <GoldParticles />

      <div
        className="grain-overlay pointer-events-none fixed inset-0 z-[3] opacity-[0.04]"
        aria-hidden="true"
      />

      {children}

      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-[4] h-24 bg-gradient-to-t from-[#050505] to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}
