import { ArrowRight, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_MENU_DATA, type NavCategoryId } from "@/data/navMenuData";

const categoryImages: Record<NavCategoryId, { src: string; alt: string; label: string }> = {
  "safari-packages": { src: "/images/safari-vehicle.jpg", alt: "Safari vehicle on the Kenyan plains", label: "Into the wild" },
  "transport-transfers": { src: "/images/jkia-arrival.webp", alt: "Arrival at Nairobi's Jomo Kenyatta International Airport", label: "From runway to road" },
  "coastal-beach": { src: "/images/coast.jpg", alt: "White sand and turquoise water on the Kenyan coast", label: "The Indian Ocean" },
  "day-trips": { src: "/images/tea-harvest.webp", alt: "Kenyan tea country", label: "A day well spent" },
  "seasonal-migration": { src: "/images/safari-drive-poster.webp", alt: "A safari vehicle crossing open savannah", label: "Follow the seasons" },
};

export default function KenyaMegaMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeCategory, setActiveCategory] = useState<NavCategoryId>("safari-packages");
  const category = NAV_MENU_DATA.find(item => item.id === activeCategory);
  const image = categoryImages[activeCategory];

  useEffect(() => {
    if (!isOpen) setActiveCategory("safari-packages");
  }, [isOpen]);

  if (!isOpen || !category) return null;

  return (
    <section className="mega-panel" aria-label="Explore Kenya" onKeyDown={event => { if (event.key === "Escape") onClose(); }}>
      <div className="mega-categories" role="tablist" aria-label="Explore by category">
        <p className="mega-label">Find your way</p>
        {NAV_MENU_DATA.map(item => (
          <button key={item.id} type="button" role="tab" aria-selected={activeCategory === item.id} className={`mega-category ${activeCategory === item.id ? "is-active" : ""}`} onMouseEnter={() => setActiveCategory(item.id)} onFocus={() => setActiveCategory(item.id)} onClick={() => setActiveCategory(item.id)}>
            <span>{item.title}</span><ChevronRight aria-hidden="true" />
          </button>
        ))}
        <a className="mega-view-all" href={category.viewAll.href} onClick={onClose}>{category.viewAll.label.replace(" →", "")} <ArrowRight aria-hidden="true" /></a>
      </div>
      <div className="mega-feature" role="tabpanel" aria-live="polite">
        <div className="mega-feature-copy">
          <p className="mega-label">{image.label}</p>
          <h2>{category.title}</h2>
          <p>{category.description}</p>
          <div className="mega-links">
            {category.items.slice(0, 4).map(item => <a key={item.id} href={item.href} onClick={onClose}><span>{item.title}<small>{item.subtitle}</small></span><ArrowRight aria-hidden="true" /></a>)}
          </div>
        </div>
        <figure className="mega-photo"><img src={image.src} alt={image.alt} /><figcaption>{image.label}<span>Kenya, considered</span></figcaption></figure>
      </div>
    </section>
  );
}
