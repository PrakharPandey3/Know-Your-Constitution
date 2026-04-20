import { useState } from "react";
import { situations } from "@/data/situations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Home, Briefcase, ShieldAlert, Check, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
const iconMap = {
    shield: Shield, home: Home, briefcase: Briefcase, "shield-alert": ShieldAlert,
};
export default function Situations() {
    const [active, setActive] = useState(situations[0].id);
    const current = situations.find((s) => s.id === active);
    return (<div className="container-app py-10 sm:py-14">
      <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Situation-Based Rights Guide</h1>
        <p className="text-muted-foreground">Pick a real-life situation to see your rights and what to do.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-10">
        {situations.map((s) => {
            const Icon = iconMap[s.icon] || Shield;
            const isActive = active === s.id;
            return (<button key={s.id} onClick={() => setActive(s.id)} className={cn("text-left rounded-2xl p-5 border transition-smooth", isActive
                    ? "bg-gradient-primary text-primary-foreground border-transparent shadow-glow"
                    : "bg-card border-border hover:border-primary/40 hover:shadow-elegant")}>
              <Icon className="h-6 w-6 mb-3"/>
              <h3 className="font-display font-semibold">{s.title}</h3>
              <p className={cn("text-xs mt-1", isActive ? "opacity-90" : "text-muted-foreground")}>{s.summary}</p>
            </button>);
        })}
      </div>

      <Card className="bg-gradient-card shadow-elevated max-w-4xl mx-auto animate-fade-in" key={current.id}>
        <CardHeader>
          <CardTitle className="font-display text-2xl">{current.title}</CardTitle>
          <p className="text-muted-foreground text-sm">{current.summary}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <section>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-primary mb-2">Your rights</h4>
            <ul className="space-y-2">
              {current.rights.map((r, i) => (<li key={i} className="flex gap-2 text-sm"><Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5"/>{r}</li>))}
            </ul>
          </section>

          <div className="grid sm:grid-cols-2 gap-5">
            <section className="rounded-xl bg-success-soft p-4">
              <h4 className="text-sm font-semibold text-success mb-2">Authorities CAN</h4>
              <ul className="space-y-1.5 text-sm">
                {current.authoritiesCan.map((c, i) => <li key={i}>• {c}</li>)}
              </ul>
            </section>
            <section className="rounded-xl bg-destructive/10 p-4">
              <h4 className="text-sm font-semibold text-destructive mb-2">Authorities CANNOT</h4>
              <ul className="space-y-1.5 text-sm">
                {current.authoritiesCannot.map((c, i) => <li key={i} className="flex gap-2"><X className="h-4 w-4 flex-shrink-0 mt-0.5"/>{c}</li>)}
              </ul>
            </section>
          </div>

          <section>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">What you should do</h4>
            <ol className="space-y-2">
              {current.steps.map((s, i) => (<li key={i} className="flex gap-3 text-sm">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">{i + 1}</span>
                  {s}
                </li>))}
            </ol>
          </section>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border">
            <span className="text-xs text-muted-foreground">Related:</span>
            {current.relatedSections.map((sec) => (<Badge key={sec} variant="outline" className="bg-primary-soft text-primary border-primary/20">{sec}</Badge>))}
            <Button variant="ghost" size="sm" asChild className="ml-auto">
              <a href={`/search?q=${encodeURIComponent(current.relatedSections[0] || "")}`}>
                See full law <ArrowRight className="h-3.5 w-3.5"/>
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>);
}
