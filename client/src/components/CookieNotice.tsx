import { useEffect, useState } from "react";

// Only essential storage is used, so this informs rather than asks. If analytics
// or ads are added, replace it with an accept/reject consent banner.
export default function CookieNotice() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { try { setVisible(!localStorage.getItem("cookie-notice")); } catch { setVisible(true); } }, []);
  if (!visible) return null;
  const close = () => { try { localStorage.setItem("cookie-notice", "seen"); } catch { /* private mode */ } setVisible(false); };
  return (
    <aside className="cookie-notice" aria-label="Cookie notice">
      <p>We use only essential cookies. <a href="/privacy">Privacy policy</a></p>
      <button type="button" onClick={close}>OK</button>
    </aside>
  );
}
