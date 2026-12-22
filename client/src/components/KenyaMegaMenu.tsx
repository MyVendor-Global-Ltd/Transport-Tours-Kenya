import { ChevronRight, X, ArrowRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { NAV_MENU_DATA, type NavCategoryId } from "@/data/navMenuData";

export default function KenyaMegaMenu({ isOpen, onClose, onPointerLeave }: { isOpen: boolean; onClose: () => void; onPointerLeave?: () => void }) {
  const [activeCategory, setActiveCategory] = useState<NavCategoryId>("safari-packages");
  const [isPointerInside, setIsPointerInside] = useState(false);

  const category = NAV_MENU_DATA.find(c => c.id === activeCategory);

  const handleMouseEnter = useCallback(() => setIsPointerInside(true), []);
  const handleMouseLeave = useCallback(() => setIsPointerInside(false), []);

  // Close when a category is selected on mobile
  useEffect(() => {
    if (!isOpen) setActiveCategory("safari-packages");
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop dim */}
      <div
        className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Mega-menu panel */}
      <section
        className="fixed inset-0 z-[70] flex flex-col h-full w-full max-w-[92vw] max-h-[92vh] rounded-2xl border border-white/10 bg-white/95 text-ink shadow-2xl overflow-hidden"
        role="menu"
        onMouseEnter={() => onPointerLeave?.()}
        onMouseLeave={() => onPointerLeave?.()}
      >
        {/* Header bar */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-white/20 bg-white/80 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-sm tracking-tighter uppercase">Explore Kenya</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/60 rounded-lg transition-colors" aria-label="Close menu">
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Two-panel body */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left sidebar: categories */}
          <aside className="flex-none w-64 border-r border-white/20 bg-white/70 backdrop-blur-sm overflow-y-auto">
            <nav className="p-4 space-y-1" role="menubar" aria-label="Main categories">
              {NAV_MENU_DATA.map(cat => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    onMouseEnter={() => setActiveCategory(cat.id)}
                    role="menuitem"
                    aria-expanded={active}
                    className={`
                      w-full flex flex-col items-start gap-1 px-4 py-3 text-left rounded-xl transition-all duration-200
                      ${active
                        ? "bg-coral/10 border border-coral/30 text-ink font-bold shadow-sm"
                        : "text-ink/70 hover:bg-white/50 hover:text-ink border-transparent"}
                    `}
                  >
                    <span className="font-display font-semibold text-sm tracking-tight uppercase">{cat.title}</span>
                    <span className="text-xs text-ink/40 leading-none">{cat.description}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right panel: 3-column grid */}
          <main className="flex-1 overflow-y-auto p-6">
            {category && (
              <>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-1 h-4 bg-coral rounded-full" />
                  <span className="font-display font-bold text-sm tracking-tighter uppercase text-ink/80">{category.title}</span>
                </div>
                <p className="text-ink/60 text-sm mb-8 max-w-md">{category.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {category.items.map(item => (
                    <article
                      key={item.id}
                      className="group relative flex flex-col rounded-xl border border-white/30 bg-white/60 backdrop-blur-sm overflow-hidden hover:border-coral/50 transition-all duration-200"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='500' viewBox='0 0 400 500'%3E%3Crect fill='%23e7e5db' width='400' height='500'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239a9686' font-family='DM Mono, monospace' font-size='14'%3EImage%3C/text%3E%3C/svg%3E";
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <span className="absolute bottom-1 left-1 px-2 py-1 rounded text-[.65rem] font-medium text-white bg-black/60 backdrop-blur-sm">
                          {item.subtitle}
                        </span>
                      </div>
                      <div className="px-3 py-3 flex-1 flex flex-col">
                        <h3 className="font-display font-bold text-sm tracking-tight text-ink leading-tight group-hover:text-coral transition-colors">{item.title}</h3>
                        <a
                          href={item.href}
                          className="mt-auto flex items-center gap-1 text-[.68rem] font-bold text-coral uppercase tracking-wider hover:gap-1.5 transition-gap"
                        >
                          View details <ArrowRight className="w-3 h-3" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/20">
                  <a
                    href={category.viewAll.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-coral transition-colors"
                  >
                    {category.viewAll.label} <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </>
            )}
          </main>
        </div>

        {/* Footer credit */}
        <footer className="px-6 py-3 border-t border-white/20 bg-white/80 text-[.62rem] text-ink/40 text-center font-mono tracking-wider uppercase">
          Images: Unsplash & Pexels (watermark-free)
        </footer>
      </section>

      {/* Mobile drawer overlay (shown on small screens) */}
      <div className="md:hidden fixed inset-0 z-[80] flex flex-col h-full w-full bg-white/95 border-l border-white/20 shadow-2xl transform transition-transform duration-300 translate-x-full">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/20 bg-white/90">
          <span className="font-display font-bold text-sm tracking-tighter uppercase">Menu</span>
          <button onClick={onClose} className="p-2 hover:bg-white/60 rounded-lg"><X className="w-5 h-5" /></button>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-2" role="menu">
          {NAV_MENU_DATA.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              role="menuitem"
              aria-expanded={activeCategory === cat.id}
              className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-xl transition-all ${
                activeCategory === cat.id
                  ? "bg-coral/10 border border-coral/30 text-ink font-bold"
                  : "text-ink/70 hover:bg-white/50 hover:text-ink border-transparent"
              }`}
            >
              <span className="font-display font-semibold text-sm tracking-tight uppercase">{cat.title}</span>
              {activeCategory === cat.id && <ChevronRight className="w-4 h-4 text-coral" />}
            </button>
          ))}
        </nav>
        {category && (
          <div className="p-4 border-t border-white/20 bg-white/80 space-y-3">
            <h3 className="font-display font-bold text-sm tracking-tight text-ink">{category.title}</h3>
            <div className="space-y-2">
              {category.items.map(item => (
                <a
                  key={item.id}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg border border-white/30 bg-white/60 text-sm font-medium text-ink hover:bg-white/80 hover:text-coral transition-all"
                >
                  <img src={item.image} alt={item.imageAlt} className="w-10 h-10 rounded object-cover" loading="lazy" />
                  <span>{item.title}</span>
                  <ArrowRight className="w-3 h-3 text-ink/40" />
                </a>
              ))}
            </div>
            <a
              href={category.viewAll.href}
              className="block px-3 py-2 text-xs font-bold text-coral uppercase tracking-wider hover:underline"
            >
              {category.viewAll.label}
            </a>
          </div>
        )}
      </div>
    </>
  );
}
