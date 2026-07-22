"use client";

const wisps = [
  { left: "8%", width: "420px", delay: "0s", duration: "18s", opacity: 0.22 },
  { left: "28%", width: "560px", delay: "-4s", duration: "22s", opacity: 0.18 },
  { left: "52%", width: "480px", delay: "-8s", duration: "20s", opacity: 0.2 },
  { left: "72%", width: "500px", delay: "-2s", duration: "24s", opacity: 0.16 },
  { left: "88%", width: "380px", delay: "-6s", duration: "19s", opacity: 0.19 },
];

export default function SmokeLayer() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      {wisps.map((wisp, i) => (
        <div
          key={i}
          className="smoke-wisp absolute bottom-0"
          style={{
            left: wisp.left,
            width: wisp.width,
            animationDelay: wisp.delay,
            animationDuration: wisp.duration,
            opacity: wisp.opacity,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-[#1a0505]/80 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(80,0,0,0.35)_0%,transparent_65%)]" />
    </div>
  );
}
