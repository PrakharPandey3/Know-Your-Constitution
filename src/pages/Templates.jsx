import { templates } from "@/data/templates";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Download, FileText } from "lucide-react";
import { toast } from "sonner";
export default function Templates() {
    const copy = (body) => {
        navigator.clipboard.writeText(body);
        toast.success("Copied to clipboard");
    };
    const download = (title, body) => {
        const blob = new Blob([body], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${title.replace(/\s+/g, "_")}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };
    return (<div className="container-app py-10 sm:py-14">
      <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft text-primary px-3 py-1 text-xs font-medium">
          <FileText className="h-3.5 w-3.5"/> Ready-to-use
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Document Templates</h1>
        <p className="text-muted-foreground">Standard formats — fill in your details and submit.</p>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {templates.map((t) => (<Card key={t.id} className="bg-gradient-card shadow-elegant">
            <CardHeader>
              <CardTitle className="font-display">{t.title}</CardTitle>
              <p className="text-sm text-muted-foreground">{t.description}</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <pre className="whitespace-pre-wrap text-xs sm:text-sm bg-muted p-4 rounded-lg max-h-72 overflow-auto font-mono">
                {t.body}
              </pre>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => copy(t.body)} variant="outline" size="sm">
                  <Copy className="h-4 w-4"/> Copy
                </Button>
                <Button onClick={() => download(t.title, t.body)} size="sm" className="bg-gradient-primary shadow-glow">
                  <Download className="h-4 w-4"/> Download .txt
                </Button>
              </div>
            </CardContent>
          </Card>))}
      </div>
    </div>);
}
