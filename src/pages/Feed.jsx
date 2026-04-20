import { feedPosts } from "@/data/feed";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Sparkles, AlertCircle } from "lucide-react";
const meta = {
    "did-you-know": { icon: Sparkles, label: "Did you know?", cls: "bg-primary-soft text-primary" },
    "tip": { icon: Lightbulb, label: "Pro tip", cls: "bg-success-soft text-success" },
    "myth": { icon: AlertCircle, label: "Myth-buster", cls: "bg-accent-soft text-accent" },
};
export default function Feed() {
    return (<div className="container-app py-10 sm:py-14">
      <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Legal Awareness Feed</h1>
        <p className="text-muted-foreground">Bite-sized facts, tips, and myth-busters about your rights as an Indian citizen.</p>
      </div>

      <div className="max-w-3xl mx-auto grid gap-5">
        {feedPosts.map((p) => {
            const m = meta[p.type];
            const Icon = m.icon;
            return (<Card key={p.id} className="bg-gradient-card shadow-elegant hover:shadow-elevated transition-smooth">
              <CardContent className="p-5 space-y-3">
                <Badge className={`${m.cls} border-0`}>
                  <Icon className="h-3 w-3 mr-1"/> {m.label}
                </Badge>
                <h3 className="font-display font-semibold text-lg">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
              </CardContent>
            </Card>);
        })}
      </div>
    </div>);
}
