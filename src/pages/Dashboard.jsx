import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { listBookmarks, listSearches } from "@/services/userData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { BookmarkIcon, History, Sparkles, Loader2, ArrowRight } from "lucide-react";
import { laws } from "@/data/laws";
export default function Dashboard() {
    const { user } = useAuth();
    const [bookmarks, setBookmarks] = useState([]);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        if (!user)
            return;
        Promise.all([listBookmarks(user.uid), listSearches(user.uid)])
            .then(([b, h]) => { setBookmarks(b); setHistory(h); })
            .finally(() => setLoading(false));
    }, [user]);
    // Personalized recommendations from search keywords
    const recommended = (() => {
        const text = history.map((h) => h.query).join(" ").toLowerCase();
        if (!text)
            return laws.slice(0, 3);
        const seen = new Set(bookmarks.map((b) => b.section));
        return laws
            .filter((l) => !seen.has(l.section))
            .map((l) => ({ l, score: l.keywords.filter((k) => text.includes(k)).length }))
            .filter((x) => x.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 3)
            .map((x) => x.l);
    })();
    if (loading) {
        return (<div className="container-app py-20 flex justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary"/>
      </div>);
    }
    return (<div className="container-app py-10 sm:py-14">
      <div className="mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-bold">
          Hello, {user?.displayName || user?.email?.split("@")[0]} 👋
        </h1>
        <p className="text-muted-foreground mt-1">Your personal legal-awareness dashboard.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Bookmarks */}
        <Card className="lg:col-span-2 bg-gradient-card shadow-elegant">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 font-display">
              <BookmarkIcon className="h-5 w-5 text-primary"/> Saved Laws
            </CardTitle>
            <Badge variant="outline">{bookmarks.length}</Badge>
          </CardHeader>
          <CardContent>
            {bookmarks.length === 0 ? (<p className="text-sm text-muted-foreground">No bookmarks yet. Save laws to read them later.</p>) : (<ul className="space-y-2">
                {bookmarks.map((b) => (<li key={b.id}>
                    <Link to={`/search?q=${encodeURIComponent(b.section)}`} className="flex items-center justify-between gap-3 p-3 rounded-lg hover:bg-muted transition-base">
                      <div>
                        <Badge variant="secondary" className="bg-primary-soft text-primary border-0 mb-1">{b.section}</Badge>
                        <p className="text-sm font-medium">{b.title}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground"/>
                    </Link>
                  </li>))}
              </ul>)}
          </CardContent>
        </Card>

        {/* History */}
        <Card className="bg-gradient-card shadow-elegant">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display">
              <History className="h-5 w-5 text-accent"/> Recent Searches
            </CardTitle>
          </CardHeader>
          <CardContent>
            {history.length === 0 ? (<p className="text-sm text-muted-foreground">Your searches will appear here.</p>) : (<ul className="space-y-1.5">
                {history.slice(0, 8).map((h) => (<li key={h.id}>
                    <Link to={`/search?q=${encodeURIComponent(h.query)}`} className="block text-sm p-2 rounded-md hover:bg-muted truncate">
                      {h.query}
                    </Link>
                  </li>))}
              </ul>)}
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card className="lg:col-span-3 bg-gradient-soft border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display">
              <Sparkles className="h-5 w-5 text-primary"/> Recommended for you
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-3">
              {recommended.map((l) => (<Link key={l.section} to={`/search?q=${encodeURIComponent(l.section)}`} className="block p-4 rounded-xl bg-card border border-border hover:shadow-elegant hover:-translate-y-0.5 transition-smooth">
                  <Badge variant="secondary" className="bg-primary-soft text-primary border-0 mb-2">{l.section}</Badge>
                  <p className="font-medium text-sm">{l.title}</p>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{l.simpleExplanation}</p>
                </Link>))}
            </div>
            <Button asChild variant="outline" className="mt-4 w-full sm:w-auto">
              <Link to="/search">Browse all laws <ArrowRight className="h-4 w-4"/></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>);
}
