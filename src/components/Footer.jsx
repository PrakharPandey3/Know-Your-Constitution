import { Link } from "react-router-dom";
import { Scale } from "lucide-react";
export function Footer() {
    return (<footer className="border-t border-border bg-muted/30">
      <div className="container-app py-10 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2 font-display font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary">
              <Scale className="h-5 w-5 text-primary-foreground"/>
            </span>
            Know Your Constitution
          </Link>
          <p className="mt-3 text-sm text-muted-foreground max-w-md">
            Plain-language access to Indian laws and rights — built so every citizen can stand up for themselves.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/search" className="hover:text-foreground">Law Search</Link></li>
            <li><Link to="/situations" className="hover:text-foreground">Situations</Link></li>
            <li><Link to="/fir-guide" className="hover:text-foreground">FIR Guide</Link></li>
            <li><Link to="/templates" className="hover:text-foreground">Templates</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-3">Helplines</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Emergency: <span className="font-semibold text-foreground">112</span></li>
            <li>Cyber Crime: <span className="font-semibold text-foreground">1930</span></li>
            <li>Women: <span className="font-semibold text-foreground">181 / 1091</span></li>
            <li>Child: <span className="font-semibold text-foreground">1098</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-app py-4 text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()} Know Your Constitution. Educational use only — not legal advice.
        </div>
      </div>
    </footer>);
}
