import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Disclaimer } from "./Disclaimer";
export function Layout({ children }) {
    return (<div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 animate-fade-in">{children}</main>
      <Disclaimer />
      <Footer />
    </div>);
}
