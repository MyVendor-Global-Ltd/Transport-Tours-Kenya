// POST helper for the public forms: fetches the anti-CSRF token first.
export async function postForm(url: string, data: Record<string, unknown>) {
  const fail = "Could not send your request. Please try again or email us directly.";
  const tokenResponse = await fetch("/api/csrf", { credentials: "same-origin" }).catch(() => null);
  const token = tokenResponse?.ok ? (await tokenResponse.json().catch(() => ({}))).token : undefined;
  if (!token) throw new Error(fail);
  const response = await fetch(url, {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", "X-CSRF-Token": token },
    body: JSON.stringify(data),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || fail);
}
