import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import { searchLaws } from "@/lib/legalLogic";
import { laws } from "@/data/laws";
import { LawCard } from "@/components/LawCard";
import { useAuth } from "@/context/AuthContext";
import { logSearch } from "@/services/userData";
const SUGGESTIONS = ["IPC 420", "FIR", "police arrest", "online fraud", "landlord deposit", "domestic violence"];
export default function LawSearch() {
    const [params, setParams] = useSearchParams();
    const initial = params.get("q") || "";
    const [q, setQ] = useState(initial);
    const [submitted, setSubmitted] = useState(initial);
    const { user } = useAuth();
    const results = useMemo(() => submitted ? searchLaws(submitted) : [], [submitted]);
    useEffect(() => {
        if (submitted && user)
            logSearch(user.uid, submitted).catch(() => { });
    }, [submitted, user]);
    const submit = (e) => {
        e?.preventDefault();
        setSubmitted(q);
        setParams(q ? { q } : {});
    };
    return (<div className="container-app py-10 sm:py-14">
      <div className="max-w-3xl mx-auto text-center space-y-3 mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Law Search</h1>
        <p className="text-muted-foreground">Search IPC sections, legal terms, or describe a real-life situation.</p>
      </div>

      <form onSubmit={submit} className="max-w-2xl mx-auto flex gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. IPC 420, FIR, police taking money..." className="pl-9 h-12 text-base"/>
        </div>
        <Button type="submit" size="lg" className="bg-gradient-primary shadow-glow">Search</Button>
      </form>

      <div className="max-w-2xl mx-auto flex flex-wrap gap-2 justify-center mb-10">
        <span className="text-xs text-muted-foreground self-center">Try:</span>
        {SUGGESTIONS.map((s) => (<Badge key={s} variant="outline" className="cursor-pointer hover:bg-primary-soft hover:border-primary" onClick={() => { setQ(s); setSubmitted(s); setParams({ q: s }); }}>
            {s}
          </Badge>))}
      </div>

      <div className="max-w-3xl mx-auto space-y-5">
        {submitted && results.length === 0 && (<p className="text-center text-muted-foreground py-10">
            No results for "<strong>{submitted}</strong>". Try a simpler keyword or browse all laws below.
          </p>)}
        {!submitted && (<>
            <h2 className="font-display font-semibold text-xl mb-2">Browse all laws</h2>
            {laws.map((l) => <LawCard key={l.section} law={l}/>)}
          </>)}
        {results.map((l) => <LawCard key={l.section} law={l}/>)}
      </div>
    </div>);
}
