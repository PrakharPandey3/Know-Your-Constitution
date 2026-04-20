import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, ShieldAlert, FileText, BookOpen, Lightbulb, Newspaper, ScrollText, Brain, ArrowRight, Sparkles, } from "lucide-react";
const features = [
    { to: "/search", icon: Search, title: "Law Search", desc: "Find IPC sections and legal terms in plain English." },
    { to: "/situations", icon: ShieldAlert, title: "Situation Guide", desc: "Know your rights in police, work and tenancy issues." },
    { to: "/scam-detector", icon: Brain, title: "Scam Detector", desc: "Paste a message — instantly check if it's a scam." },
    { to: "/fir-guide", icon: FileText, title: "FIR Guide", desc: "Step-by-step guide to filing a First Information Report." },
    { to: "/explain", icon: Lightbulb, title: "Explain My Case", desc: "Describe your issue and get matched laws + next steps." },
    { to: "/feed", icon: Newspaper, title: "Awareness Feed", desc: "Bite-sized 'Did you know?' posts about your rights." },
    { to: "/quiz", icon: BookOpen, title: "Legal Quiz", desc: "Is this legal or not? Test your awareness." },
    { to: "/templates", icon: ScrollText, title: "Templates", desc: "Ready-made FIR drafts and complaint letters." },
];
export default function Home() {
    return (<>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-90"/>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_hsl(0_0%_100%/0.2),transparent_60%)]"/>
        <div className="container-app relative py-20 sm:py-28 text-primary-foreground">
          <div className="max-w-3xl space-y-6 animate-fade-in">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-medium border border-white/20">
              <Sparkles className="h-3.5 w-3.5"/> Built for every Indian citizen
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-balance">
              Know your rights.<br />
              <span className="opacity-90">Don't get misled.</span>
            </h1>
            <p className="text-lg sm:text-xl opacity-90 max-w-2xl text-balance">
              Indian laws explained in plain English. Search any IPC section, check if a situation is a scam, and learn exactly what to do — without legal jargon.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/95 shadow-coral">
                <Link to="/search">Search a Law <ArrowRight className="h-4 w-4"/></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 border-white/40 text-white hover:bg-white/20 hover:text-white">
                <Link to="/explain">Explain my situation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container-app py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Everything you need, in one place</h2>
          <p className="text-muted-foreground">
            From understanding an IPC section to filing an FIR — every tool is built for non-lawyers.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (<Link key={f.to} to={f.to} className="group">
              <Card className="h-full bg-gradient-card border-border/60 shadow-elegant hover:shadow-elevated hover:-translate-y-1 transition-smooth">
                <CardContent className="p-6 space-y-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-base">
                    <f.icon className="h-5 w-5"/>
                  </span>
                  <h3 className="font-display font-semibold text-lg">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            </Link>))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-app pb-20">
        <div className="rounded-3xl bg-gradient-soft border border-border p-8 sm:p-12 text-center">
          <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3">Save laws. Track your queries. Stay ready.</h3>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            Create a free account to bookmark laws, see your search history, and get personalized recommendations.
          </p>
          <Button asChild size="lg" className="bg-gradient-primary shadow-glow">
            <Link to="/signup">Create free account</Link>
          </Button>
        </div>
      </section>
    </>);
}
