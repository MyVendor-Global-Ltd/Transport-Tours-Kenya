import { ArrowRight, MapPin } from "lucide-react";

type Service = { number: string; title: string; body: string; image: string };

type Props = {
  services: Service[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onPlan: () => void;
};

export default function TransportServiceShowcase({ services, activeIndex, onSelect, onPlan }: Props) {
  const service = services[activeIndex];

  return (
    <section id="services" className="services-section service-landscape" aria-labelledby="services-title">
      <img key={service.image} className="service-landscape-image" src={service.image} alt="" aria-hidden="true" />
      <div className="service-landscape-wash" />

      <div className="service-landscape-topline">
        <div className="section-kicker light"><span>02</span><span className="kicker-line" /><span>Move well</span></div>
        <div className="service-current"><span className="service-current-dot" /> Transport / Kenya</div>
      </div>

      <div className="service-landscape-content">
        <div className="service-landscape-copy">
          <p className="eyebrow light"><MapPin aria-hidden="true" /> Transport, considered</p>
          <h2 id="services-title">One road.<br /><em>Many ways to arrive.</em></h2>
          <p className="service-landscape-intro">From the first airport welcome to the final ocean horizon, we coordinate the details that make Kenya feel easy.</p>
          <div className="service-landscape-tabs" role="tablist" aria-label="Transport services">
            {services.map((item, index) => (
              <button
                key={item.number}
                id={`transport-tab-${item.number}`}
                className={`service-landscape-tab ${index === activeIndex ? "is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-controls="transport-service-panel"
                onClick={() => onSelect(index)}
              >
                <span>{item.number}</span>{item.title}
              </button>
            ))}
          </div>
        </div>

        <aside id="transport-service-panel" className="service-landscape-panel" role="tabpanel" aria-labelledby={`transport-tab-${service.number}`}>
          <div className="service-panel-top"><span>Selected service</span><strong>{service.number} / {services.length.toString().padStart(2, "0")}</strong></div>
          <div className="service-panel-rule" />
          <p className="service-panel-kicker">Transport / {service.number}</p>
          <h3>{service.title}</h3>
          <p className="service-panel-copy">{service.body}</p>
          <button className="service-panel-link" type="button" onClick={onPlan}>Plan this journey <ArrowRight aria-hidden="true" /></button>
          <div className="service-panel-foot"><span>Transport &amp; tours Kenya</span><span>Kenya</span></div>
        </aside>
      </div>

      <div className="service-landscape-bottomline">
        <span>Transport services / {service.title}</span>
        <span>Choose a service to explore <i>{service.number}</i></span>
      </div>
    </section>
  );
}
