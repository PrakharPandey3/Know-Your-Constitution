import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bookmark, BookmarkCheck, Check, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { addBookmark, removeBookmark, isBookmarked } from "@/services/userData";
import { toast } from "sonner";
export function LawCard({ law }) {
    const { user } = useAuth();
    const [bookmarked, setBookmarked] = useState(false);
    const [busy, setBusy] = useState(false);
    useEffect(() => {
        if (user)
            isBookmarked(user.uid, law.section).then(setBookmarked).catch(() => { });
    }, [user, law.section]);
    const toggle = async () => {
        if (!user) {
            toast.error("Please log in to bookmark laws.");
            return;
        }
        setBusy(true);
        try {
            if (bookmarked) {
                await removeBookmark(user.uid, law.section);
                setBookmarked(false);
                toast.success("Removed from bookmarks");
            }
            else {
                await addBookmark(user.uid, law.section, law.title);
                setBookmarked(true);
                toast.success("Saved to bookmarks");
            }
        }
        catch (e) {
            toast.error(e.message || "Could not update bookmark");
        }
        finally {
            setBusy(false);
        }
    };
    return (<Card className="bg-gradient-card shadow-elegant hover:shadow-elevated transition-smooth border-border/60">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <Badge variant="secondary" className="bg-primary-soft text-primary border-0">
              {law.section}
            </Badge>
            <CardTitle className="text-xl font-display">{law.title}</CardTitle>
            <p className="text-xs text-muted-foreground">{law.category}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={toggle} disabled={busy} aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}>
            {bookmarked
            ? <BookmarkCheck className="h-5 w-5 text-accent"/>
            : <Bookmark className="h-5 w-5"/>}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        <section>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">In simple words</h4>
          <p className="text-sm leading-relaxed">{law.simpleExplanation}</p>
        </section>
        <section className="rounded-lg bg-primary-soft/60 p-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Real-life example</h4>
          <p className="text-sm leading-relaxed">{law.example}</p>
        </section>
        <section>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">What it means for you</h4>
          <p className="text-sm leading-relaxed">{law.meaning}</p>
        </section>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-success mb-2 flex items-center gap-1">
              <Check className="h-3.5 w-3.5"/> Do
            </h4>
            <ul className="space-y-1.5 text-sm">
              {law.dos.map((d, i) => (<li key={i} className="flex gap-2"><span className="text-success">•</span><span>{d}</span></li>))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-destructive mb-2 flex items-center gap-1">
              <X className="h-3.5 w-3.5"/> Don't
            </h4>
            <ul className="space-y-1.5 text-sm">
              {law.donts.map((d, i) => (<li key={i} className="flex gap-2"><span className="text-destructive">•</span><span>{d}</span></li>))}
            </ul>
          </div>
        </div>
        {law.punishment && (<p className="text-xs text-muted-foreground border-t border-border pt-3">
            <strong className="text-foreground">Punishment:</strong> {law.punishment}
          </p>)}
      </CardContent>
    </Card>);
}
