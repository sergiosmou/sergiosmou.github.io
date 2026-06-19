export default function SigmaAnimation() {
  return (
    <div className="flex items-center justify-center">
      <span
        className="text-primary-600 sigma-enter"
        style={{ fontFamily: "'Times New Roman', serif", fontSize: 'clamp(16rem, 24vw, 22rem)', lineHeight: 1 }}
      >
        Σ
      </span>
      <style>{`
        .sigma-enter {
          opacity: 0;
          transform: translateY(20px);
          animation: sigmaFadeUp 1s ease-out 0.3s forwards;
        }
        @keyframes sigmaFadeUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
