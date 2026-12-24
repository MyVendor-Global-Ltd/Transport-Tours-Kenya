import { useEffect, useState } from "react";
import { Button, Photo } from "../components/ui-kit";
import { company, destinations } from "../content/site";
import { postForm } from "../lib/api";

const types = [["Transport", "Transport"], ["Tour", "Tour"], ["Both", "Both"]];

export default function PlanJourney() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [prefill, setPrefill] = useState({ type: "", destination: "" });
  const [today, setToday] = useState("");
  const [start, setStart] = useState("");
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    setPrefill({ type: query.get("type") ?? "", destination: (query.get("destination") ?? "").slice(0, 180) });
    setToday(new Date().toISOString().slice(0, 10));
  }, []);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending"); setError("");
    try { await postForm("/api/plan-journey", Object.fromEntries(new FormData(event.currentTarget).entries())); setStatus("sent"); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not send your enquiry."); setStatus("idle"); }
  };
  return (
    <section className="plan">
      <aside className="plan-media"><Photo name="acacia" sizes="(max-width: 900px) 100vw, 40vw" priority /><div><p className="kicker">Plan My Journey</p><p>Six details, and we can start shaping your trip.</p></div></aside>
      <div className="plan-body">
        {status === "sent" ? (
          <div className="prose" role="status"><h1>Thank you.</h1><p>Your enquiry has been sent. This is not yet a booking.</p><Button href="/">Back to the homepage</Button></div>
        ) : (
          <>
            <h1>Plan my <em>journey.</em></h1>
            <form className="enquiry" onSubmit={submit} key={`${prefill.type}|${prefill.destination}`}>
              <fieldset className="choice"><legend>What do you need?</legend>{types.map(([value, label]) => <label key={value}><input type="radio" name="journeyType" value={value} required defaultChecked={prefill.type === value} /><span>{label}</span></label>)}</fieldset>
              <label className="full">Destination<input name="destination" list="places" required maxLength={180} defaultValue={prefill.destination} placeholder="Where would you like to go?" /></label>
              <datalist id="places">{destinations.map(d => <option key={d.slug} value={d.name} />)}</datalist>
              <label>Start date<input name="startDate" type="date" required min={today} value={start} onChange={e => setStart(e.target.value)} /></label>
              <label>End date<input name="endDate" type="date" min={start || today} /></label>
              <label>Adults<input name="adults" type="number" min="1" max="50" defaultValue="2" required inputMode="numeric" /></label>
              <label>Children<input name="children" type="number" min="0" max="50" defaultValue="0" required inputMode="numeric" /></label>
              <label className="full">Full name<input name="name" autoComplete="name" required maxLength={120} /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
              <label>Phone or WhatsApp<input name="phone" type="tel" autoComplete="tel" required minLength={6} maxLength={40} pattern="[+0-9\s().\-]+" /></label>
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="trap" />
              {error && <p className="form-error full" role="alert">{error}</p>}
              <button className="btn btn-solid full" type="submit" disabled={status === "sending"}><span>{status === "sending" ? "Sending…" : "Send enquiry"}</span></button>
              <p className="small full">By sending, you agree to be contacted about your enquiry. See the <a href="/privacy">privacy policy</a> or write to {company.email}.</p>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
