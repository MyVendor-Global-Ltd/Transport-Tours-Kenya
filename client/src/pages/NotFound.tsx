import { Button } from "../components/ui-kit";
export default function NotFound() {
  return <section className="section text-page"><div className="wrap prose"><h1>Page not found</h1><p>The page you asked for does not exist.</p><Button href="/">Back to the homepage</Button></div></section>;
}
