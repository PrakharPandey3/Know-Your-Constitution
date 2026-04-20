import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Scale, Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
const links = [
    { to: "/search", label: "Law Search" },
    { to: "/situations", label: "Situations" },
    { to: "/scam-detector", label: "Scam Check" },
    { to: "/fir-guide", label: "FIR Guide" },
    { to: "/explain", label: "Explain My Case" },
    { to: "/feed", label: "Feed" },
    { to: "/quiz", label: "Quiz" },
];
export function Navbar() {
    const { user, logOut } = useAuth();
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const handleLogout = async () => {
        await logOut();
        navigate("/");
    };
    return (<header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-lg">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
            <Scale className="h-5 w-5 text-primary-foreground"/>
          </span>
          <span className="hidden sm:inline">Know Your Constitution</span>
          <span className="sm:hidden">KYC</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (<NavLink key={l.to} to={l.to} className={({ isActive }) => cn("px-3 py-2 rounded-md text-sm font-medium transition-base", isActive
                ? "text-primary bg-primary-soft"
                : "text-muted-foreground hover:text-foreground hover:bg-muted")}>
              {l.label}
            </NavLink>))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          {user ? (<>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/dashboard"><LayoutDashboard className="h-4 w-4"/>Dashboard</Link>
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4"/>Sign out
              </Button>
            </>) : (<>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">Log in</Link>
              </Button>
              <Button size="sm" asChild className="bg-gradient-primary shadow-glow">
                <Link to="/signup">Get started</Link>
              </Button>
            </>)}
        </div>

        <button className="lg:hidden p-2 rounded-md hover:bg-muted" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5"/> : <Menu className="h-5 w-5"/>}
        </button>
      </div>

      {open && (<div className="lg:hidden border-t border-border bg-background animate-fade-in">
          <nav className="container-app py-3 flex flex-col gap-1">
            {links.map((l) => (<NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className={({ isActive }) => cn("px-3 py-2 rounded-md text-sm font-medium", isActive ? "text-primary bg-primary-soft" : "text-foreground hover:bg-muted")}>
                {l.label}
              </NavLink>))}
            <div className="border-t border-border my-2"/>
            {user ? (<>
                <Link to="/dashboard" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-muted">Dashboard</Link>
                <button onClick={() => { setOpen(false); handleLogout(); }} className="text-left px-3 py-2 rounded-md text-sm font-medium hover:bg-muted">Sign out</button>
              </>) : (<>
                <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-muted">Log in</Link>
                <Link to="/signup" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-sm font-medium bg-gradient-primary text-primary-foreground">Get started</Link>
              </>)}
          </nav>
        </div>)}
    </header>);
}
