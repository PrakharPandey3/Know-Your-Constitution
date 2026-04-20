import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LawCard } from "@/components/LawCard";
import { explainCase } from "@/lib/legalLogic";
import { Lightbulb, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { logSearch } from "@/services/userData";
export default function ExplainCase() {
    const [text, setText] = useState("");
    const [advice, setAdvice] = useState(null);
    const [busy, setBusy] = useState(false);
    const { user } = useAuth();
    const run = () => {
        setBusy(true);
        setTimeout(() => {
            setAdvice(explainCase(text));
            if (user)
                logSearch(user.uid, text.slice(0, 80)).catch(() => { });
            setBusy(false);
        }, 250);
    };
    return (<div className="container-app py-10 sm:py-14">
      <div className="max-w-3xl mx-auto text-center space-y-3 mb-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft text-accent px-3 py-1 text-xs font-medium">
          <Lightbulb className="h-3.5 w-3.5"/> AI-free, rule-based
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Explain My Case</h1>
        <p className="text-muted-foreground">Describe your issue in your own words. We'll match relevant laws and suggest next steps.</p>
      </div>

      <Card className="max-w-3xl mx-auto bg-gradient-card shadow-elegant">
        <CardContent className="p-5 space-y-4">
          <Textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} placeholder="e.g. My landlord cut off my electricity because I asked for repair work in my flat. He's now asking me to vacate within 2 days."/>
          <Button onClick={run} disabled={!text.trim() || busy} className="bg-gradient-primary shadow-glow">
            {busy && <Loader2 className="h-4 w-4 animate-spin"/>} Get advice
          </Button>
        </CardContent>
      </Card>

      {advice && (<div className="max-w-3xl mx-auto mt-8 space-y-6 animate-fade-in">
          <div className="grid gap-5 sm:grid-cols-2">
            <Card className="bg-success-soft border-success/30">
              <CardHeader><CardTitle className="text-lg text-success">Your rights</CardTitle></CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {advice.rights.map((r, i) => <li key={i}>• {r}</li>)}
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-primary-soft border-primary/30">
              <CardHeader><CardTitle className="text-lg text-primary">Suggested next steps</CardTitle></CardHeader>
              <CardContent>
                <ol className="space-y-2 text-sm">
                  {advice.nextSteps.map((s, i) => (<li key={i} className="flex gap-2">
                      <span className="font-bold text-primary">{i + 1}.</span>{s}
                    </li>))}
                </ol>
              </CardContent>
            </Card>
          </div>

          {advice.matchedLaws.length > 0 && (<div className="space-y-4">
              <h3 className="font-display text-xl font-semibold">Relevant laws</h3>
              {advice.matchedLaws.map((l) => <LawCard key={l.section} law={l}/>)}
            </div>)}
        </div>)}
    </div>);
}
