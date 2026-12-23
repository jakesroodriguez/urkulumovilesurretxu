import React, { useState, useRef } from "react";

const JrgStudioCard = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardStyle, setCardStyle] = useState<React.CSSProperties>({});
  const [spotlightOpacity, setSpotlightOpacity] = useState(0);
  
  const [rating, setRating] = useState<number | null>(null);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [imgSrc, setImgSrc] = useState("/favicon.ico");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);

    const rotateY = dx * 5;
    const rotateX = -dy * 5;

    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;

    setCardStyle({
      transform: `rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateZ(8px)`,
      // Cast custom properties as any to satisfy TypeScript
      ["--mouse-x" as any]: `${mx}%`,
      ["--mouse-y" as any]: `${my}%`,
    });
    setSpotlightOpacity(1);
  };

  const handleMouseLeave = () => {
    setCardStyle({});
    setSpotlightOpacity(0);
  };

  return (
    <div className="jrg-studio-wrapper" style={{ fontFamily: "'Inter', sans-serif", maxWidth: "400px", width: "100%", margin: "0 auto" }}>
      {/* Tarjeta Interactiva 3D */}
      <div
        ref={cardRef}
        id="jrg-studio-card"
        className="footer-3d-card rounded-[32px] p-6 md:p-8 relative overflow-hidden border border-white/10 flex flex-col gap-6"
        style={{
          background: "linear-gradient(135deg, #07111e 0%, #0d1e36 100%)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
          transformStyle: "preserve-3d",
          perspective: "1000px",
          ...cardStyle
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Interactive Mouse spotlight tracker */}
        <div
          className="jrg-spotlight absolute inset-0 transition-opacity duration-500 pointer-events-none"
          style={{
            opacity: spotlightOpacity,
            background: "radial-gradient(circle 140px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(56,189,248,0.15), transparent 100%)"
          }}
        />

        {/* Corporate Aurora Glow */}
        <div
          className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ background: "radial-gradient(#38bdf8, transparent 70%)" }}
        />
        <div
          className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full blur-3xl opacity-15 pointer-events-none"
          style={{ background: "radial-gradient(#b0b7bd, transparent 70%)" }}
        />

        {/* Brand Header with Logo (Automated Web Fallback) */}
        <div
          className="flex items-center gap-3.5 pb-4 border-b border-white/5 relative z-10"
          style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
        >
          <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center p-1.5 shadow-inner transition-transform duration-500 hover:rotate-[15deg]">
            <img
              src={imgSrc}
              alt="JRG logo"
              className="w-full h-full object-contain"
              onError={() => setImgSrc("https://jrgestudio.com/favicon.png")}
            />
          </div>
          <div className="text-left font-sans">
            <span className="text-[8px] uppercase tracking-[0.25em] text-[#b0b7bd] font-bold block mb-0.5">Estudio Creativo</span>
            <h4 className="font-extrabold text-sm text-white tracking-widest uppercase">JRG ESTUDIO</h4>
          </div>
        </div>

        {/* Studio Pitch */}
        <p
          className="text-xs text-[#b0b7bd] leading-relaxed font-light text-left relative z-10"
          style={{ transform: "translateZ(20px)" }}
        >
          Diseño de interfaces a medida, desarrollo web interactivo y optimización de experiencias digitales con acabados de alta costura.
        </p>

        {/* Interactive Buttons Group */}
        <div
          className="flex flex-col gap-3 relative z-10"
          style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
        >
          {/* MAIN BUTTON: Diseña tu web */}
          <a
            href="https://www.jrgagency.eus/desarrollo-web"
            target="_blank"
            rel="noopener"
            className="jrg-super-btn relative py-4 px-5 rounded-2xl flex items-center justify-between overflow-hidden transition-all duration-500 hover:scale-[1.03] active:scale-[0.98] shadow-lg group/btn"
            style={{
              background: "linear-gradient(135deg, #102a43 0%, #1e3a5f 100%)",
              border: "1px solid rgba(255,255,255,0.12)",
              transform: "translateZ(10px)"
            }}
          >
            <div
              className="absolute inset-0 -translate-x-full group-hover/btn:animate-sheen pointer-events-none"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
                transition: "transform 0.6s"
              }}
            />
            <div
              className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{
                background: "radial-gradient(circle at 50% 50%, rgba(56,189,248,0.15), transparent 70%)"
              }}
            />

            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-white text-[18px]">contact_support</span>
              <span className="text-xs font-black uppercase tracking-[0.15em] text-white">Diseña tu web</span>
            </div>
            <span className="material-symbols-outlined text-white/50 group-hover/btn:translate-x-1 group-hover/btn:text-white transition-all text-[18px]">arrow_forward</span>
          </a>

          {/* SECONDARY BUTTON: Dejar Reseña */}
          <a
            href="https://www.google.com/search?sca_esv=2dd0b3b2c41daf7e&sxsrf=APpeQnvGjnvkYKsk4B72D3fojNpPyszJig%3A1782653931276&q=JRG%20estudio&stick=H4sIAAAAAAAAAONgU1I1qEg0SzZISTVINE5ONjEyNjG1MqgwMzK3NLIwTUo1MDA2N09OW8TK7RXkrpBaXFKakpkPAAGO6OI3AAAA&mat=CWYuBBgaRwSh&ved=2ahUKEwi1zdKyh6qVAxVXVaQEHUpXEFUQrMcEegQIFxAC"
            target="_blank"
            rel="noopener noreferrer"
            className="relative p-4 rounded-2xl flex items-center gap-3.5 transition-all duration-300 hover:bg-white/[0.04] border border-white/5 group/btn2 text-left"
            style={{ transform: "translateZ(5px)" }}
          >
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover/btn2:scale-110 transition-transform duration-300">
              <span className="material-symbols-outlined text-[#b0b7bd] group-hover/btn2:text-white transition-colors text-[18px]">rate_review</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.15em] text-white">Dejar una reseña</span>
              <span className="text-[11px] text-[#b0b7bd]/70 font-light mt-0.5">Opina sobre el estudio</span>
            </div>
            <span className="ml-auto material-symbols-outlined text-white/20 group-hover/btn2:text-white group-hover/btn2:translate-x-0.5 transition-all text-[16px]">open_in_new</span>
          </a>

          {/* WHATSAPP BUTTON */}
          <a
            href="https://wa.me/34613448185"
            target="_blank"
            rel="noopener noreferrer"
            className="relative p-4 rounded-2xl flex items-center gap-3.5 transition-all duration-300 hover:bg-white/[0.04] border border-white/5 group/btn4 text-left"
            style={{ transform: "translateZ(5px)" }}
          >
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover/btn4:scale-110 transition-transform duration-300">
              <svg className="w-4 h-4 fill-[#b0b7bd] group-hover/btn4:fill-[#25D366] transition-colors" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97-1.863-1.868-4.343-2.899-6.977-2.9-5.439 0-9.861 4.37-9.866 9.8-.001 1.84.49 3.636 1.42 5.22l-.99 3.616 3.709-.968zm11.341-7.713c-.302-.15-1.788-.882-2.057-.978-.268-.097-.463-.147-.658.15-.195.296-.757.954-.928 1.148-.17.194-.341.218-.643.07-1.3-.649-2.277-1.161-3.167-2.686-.235-.403-.075-.621.077-.773.136-.137.302-.349.453-.524.15-.174.2-.299.3-.498.1-.2.05-.374-.025-.524-.075-.15-.658-1.585-.902-2.17-.238-.574-.479-.496-.658-.505-.17-.008-.365-.01-.56-.01-.196 0-.513.073-.78.365-.268.291-1.024 1.002-1.024 2.445 0 1.443 1.049 2.839 1.195 3.036.147.197 2.064 3.15 5.002 4.425.699.303 1.244.484 1.669.619.702.223 1.34.192 1.844.117.562-.083 1.788-.731 2.037-1.438.25-.706.25-1.314.175-1.439-.076-.124-.27-.199-.572-.349z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-[0.15em] text-white">WhatsApp</span>
              <span className="text-xs text-[#b0b7bd] font-semibold font-mono tracking-wide mt-0.5 whitespace-nowrap">613 44 81 85</span>
            </div>
            <span className="ml-auto material-symbols-outlined text-white/20 group-hover/btn4:text-[#25D366] group-hover/btn4:translate-x-0.5 transition-all text-[16px]">arrow_forward</span>
          </a>

        </div>

        {/* Signature credits & custom links */}
        <div className="border-t border-white/5 pt-4 flex flex-col gap-3 relative z-10" style={{ transform: "translateZ(20px)" }}>
          <div className="flex items-center justify-between text-[10px] text-[#b0b7bd]/60">
            <span>Diseñado y creado por</span>
            <span className="font-extrabold text-[#b0b7bd] hover:text-white transition-colors">JRG Estudio</span>
          </div>

          {/* Star Rating inside the card */}
          <div className="flex flex-col gap-2 pt-1 border-t border-white/[0.03]">
            <div className="flex items-center justify-between">
              <span className="text-[9px] uppercase tracking-wider text-[#b0b7bd]/50 font-bold">¿Te gusta la web?</span>
              <div className="flex items-center gap-1" id="jrg-rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(null)}
                    onClick={() => {
                      setRating(star);
                      setSubmitted(true);
                    }}
                    className="material-symbols-outlined hover:scale-125 transition-all text-[18px] cursor-pointer text-zinc-600"
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      color: star <= (hoverRating || rating || 0) ? "#38bdf8" : undefined,
                    }}
                  >
                    star
                  </button>
                ))}
              </div>
            </div>
            {/* Inline rating thank you message */}
            {submitted && (
              <div id="jrg-rating-thankyou" className="text-right text-[10px] text-[#38bdf8] font-bold animate-pulse">
                ¡Muchas gracias por valorar! 😘
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JrgStudioCard;
