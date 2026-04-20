import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FileText, CheckCircle2, Phone, ArrowRight } from "lucide-react";
const steps = [
    { title: "Go to the nearest police station", body: "You can file an FIR at ANY police station for any cognizable offence — this is called a Zero FIR. The officer cannot refuse based on jurisdiction." },
    { title: "Provide a written or oral complaint", body: "If oral, the officer must write it down and read it back to you. If written, sign every page after verifying the contents." },
    { title: "Officer registers FIR under CrPC 154", body: "The FIR gets a unique number, date, and time. You'll be asked to sign it." },
    { title: "Get a free copy", body: "Demand a copy of the FIR — it is your right under CrPC 154(2). Police cannot charge any fee." },
    { title: "If police refuse: escalate", body: "Submit a written complaint to the Superintendent of Police, then file a complaint to the Magistrate under CrPC 156(3), or approach the State Human Rights Commission." },
];
const documents = [
    "Government photo ID (Aadhaar / Voter ID / Passport / DL)",
    "Any documentary evidence (receipts, screenshots, photos, videos)",
    "Names and contact of witnesses (if any)",
    "Medical reports (in case of injury)",
];
const cannotRefuse = [
    "Cognizable offences (theft, fraud, assault, sexual offences, kidnapping, murder)",
    "Crimes against women and children — statement can be recorded by a woman officer at your residence",
    "Cybercrimes — even if the offender is in another state",
];
export default function FIRGuide() {
    return (<div className="container-app py-10 sm:py-14">
      <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft text-primary px-3 py-1 text-xs font-medium">
          <FileText className="h-3.5 w-3.5"/> Step-by-Step
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">How to File an FIR</h1>
        <p className="text-muted-foreground">A First Information Report is the first step in any criminal investigation. Filing it is your right.</p>
      </div>

      <div className="max-w-3xl mx-auto grid gap-4 mb-10">
        {steps.map((s, i) => (<Card key={i} className="bg-gradient-card shadow-elegant hover:shadow-elevated transition-smooth">
            <CardContent className="p-5 flex gap-4">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground font-bold">{i + 1}</span>
              <div>
                <h3 className="font-semibold mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.body}</p>
              </div>
            </CardContent>
          </Card>))}
      </div>

      <div className="max-w-3xl mx-auto grid gap-5 sm:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-lg">Documents to bring</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {documents.map((d, i) => (<li key={i} className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-success flex-shrink-0 mt-0.5"/>{d}</li>))}
            </ul>
          </CardContent>
        </Card>
        <Card className="bg-warning-soft border-warning/30">
          <CardHeader><CardTitle className="text-lg text-warning-foreground">Police CANNOT refuse FIR for</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-warning-foreground">
              {cannotRefuse.map((d, i) => <li key={i}>• {d}</li>)}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-3xl mx-auto mt-10 rounded-2xl bg-gradient-soft border border-border p-6 text-center">
        <Phone className="h-7 w-7 mx-auto mb-2 text-primary"/>
        <p className="text-sm">
          <strong>Emergency:</strong> 112 &nbsp;•&nbsp; <strong>Cyber:</strong> 1930 &nbsp;•&nbsp; <strong>Women:</strong> 181/1091
        </p>
        <Button asChild className="mt-4 bg-gradient-primary shadow-glow">
          <Link to="/templates">Get FIR draft template <ArrowRight className="h-4 w-4"/></Link>
        </Button>
      </div>
    </div>);
}
