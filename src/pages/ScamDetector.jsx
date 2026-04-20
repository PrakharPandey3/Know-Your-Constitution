import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { analyzeScam } from "@/lib/legalLogic";
import { LawCard } from "@/components/LawCard";
import { AlertTriangle, ShieldCheck, HelpCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
const SAMPLES = [
    "I got a call from someone saying my SBI KYC will expire today. He asked me to share OTP to keep account active.",
    "Received a court summons by registered post asking me to appear before the magistrate next month.",
    "A recruiter offered me a Rs 50,000/month work-from-home job but asked for Rs 2,500 as registration fee.",
];
const verdictMeta = {
    "likely-scam": { label: "Likely Scam", icon: AlertTriangle, cls: "bg-destructive text-destructive-foreground" },
    "suspicious": { label: "Suspicious", icon: AlertTriangle, cls: "bg-warning text-warning-foreground" },
    "likely-legal": { label: "Looks Legitimate", icon: ShieldCheck, cls: "bg-success text-success-foreground" },
    "unclear": { label: "Need More Info", icon: HelpCircle, cls: "bg-muted text-foreground" },
};
export default function ScamDetector() {
    const [text, setText] = useState("");
    const [result, setResult] = useState(null);
    const [busy, setBusy] = useState(false);
    const run = () => {
        setBusy(true);
        setTimeout(() => { setResult(analyzeScam(text)); setBusy(false); }, 250);
    };
    return (<div className="container-app py-10 sm:py-14">
      <div className="max-w-3xl mx-auto text-center space-y-3 mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Scam / Misuse Detector</h1>
        <p className="text-muted-foreground">Paste a message, call summary, or describe a situation. We'll flag red flags.</p>
      </div>

      <Card className="max-w-3xl mx-auto bg-gradient-card shadow-elegant">
        <CardContent className="p-5 space-y-4">
          <Textarea value={text} onChange={(e) => setText(e.target.value)} rows={6} placeholder="e.g. I got a WhatsApp message saying I won 25 lakh rupees and need to pay 2000 processing fee..."/>
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={run} disabled={!text.trim() || busy} className="bg-gradient-primary shadow-glow">
              {busy && <Loader2 className="h-4 w-4 animate-spin"/>} Analyze
            </Button>
            <span className="text-xs text-muted-foreground">Or try:</span>
            {SAMPLES.map((s, i) => (<Badge key={i} variant="outline" className="cursor-pointer hover:bg-primary-soft hover:border-primary" onClick={() => setText(s)}>
                Sample {i + 1}
              </Badge>))}
          </div>
        </CardContent>
      </Card>

      {result && (<div className="max-w-3xl mx-auto mt-8 space-y-6 animate-fade-in">
          <Card className="shadow-elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="font-display">Verdict</CardTitle>
                {(() => {
                const v = verdictMeta[result.verdict];
                const Icon = v.icon;
                return (<span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold", v.cls)}>
                      <Icon className="h-4 w-4"/> {v.label}
                    </span>);
            })()}
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                  <span>Confidence</span><span>{result.confidence}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-gradient-primary transition-smooth" style={{ width: `${result.confidence}%` }}/>
                </div>
              </div>

              {result.reasons.length > 0 && (<section>
                  <h4 className="text-sm font-semibold mb-2">Why?</h4>
                  <ul className="space-y-1.5 text-sm">
                    {result.reasons.map((r, i) => <li key={i}>{r}</li>)}
                  </ul>
                </section>)}

              <section>
                <h4 className="text-sm font-semibold mb-2">Recommended actions</h4>
                <ul className="space-y-1.5 text-sm">
                  {result.recommendedActions.map((a, i) => (<li key={i} className="flex gap-2"><span className="text-primary">→</span>{a}</li>))}
                </ul>
              </section>
            </CardContent>
          </Card>

          {result.relatedLaws.length > 0 && (<div className="space-y-4">
              <h3 className="font-display text-xl font-semibold">Related laws</h3>
              {result.relatedLaws.map((l) => <LawCard key={l.section} law={l}/>)}
            </div>)}
        </div>)}
    </div>);
}
