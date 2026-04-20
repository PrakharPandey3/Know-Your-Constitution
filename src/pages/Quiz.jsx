import { useMemo, useState } from "react";
import { quizQuestions } from "@/data/quiz";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, X, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";
export default function Quiz() {
    const questions = useMemo(() => [...quizQuestions].sort(() => Math.random() - 0.5), []);
    const [idx, setIdx] = useState(0);
    const [answer, setAnswer] = useState(null);
    const [score, setScore] = useState(0);
    const [done, setDone] = useState(false);
    const q = questions[idx];
    const choose = (val) => {
        if (answer !== null)
            return;
        setAnswer(val);
        if (val === q.isLegal)
            setScore((s) => s + 1);
    };
    const next = () => {
        if (idx + 1 >= questions.length)
            setDone(true);
        else {
            setIdx(idx + 1);
            setAnswer(null);
        }
    };
    const reset = () => { setIdx(0); setScore(0); setAnswer(null); setDone(false); };
    if (done) {
        return (<div className="container-app py-14">
        <Card className="max-w-xl mx-auto text-center shadow-elevated bg-gradient-card animate-scale-in">
          <CardHeader><CardTitle className="font-display text-3xl">Quiz complete!</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="text-6xl font-bold font-display bg-gradient-primary bg-clip-text text-transparent">
              {score} / {questions.length}
            </div>
            <p className="text-muted-foreground">
              {score === questions.length ? "Perfect — you know your rights!" :
                score >= questions.length * 0.7 ? "Great work! A little more practice and you'll master it." :
                    "Keep learning — knowing the law protects you."}
            </p>
            <Button onClick={reset} className="bg-gradient-primary shadow-glow">
              <RotateCw className="h-4 w-4"/> Try again
            </Button>
          </CardContent>
        </Card>
      </div>);
    }
    return (<div className="container-app py-10 sm:py-14">
      <div className="max-w-2xl mx-auto text-center space-y-3 mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Is this legal or not?</h1>
        <p className="text-muted-foreground">Quick scenarios — guess if it's legally permitted.</p>
      </div>

      <Card className="max-w-2xl mx-auto bg-gradient-card shadow-elevated">
        <CardHeader>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Question {idx + 1} of {questions.length}</span>
            <span>Score: {score}</span>
          </div>
          <CardTitle className="font-display text-xl pt-2">{q.scenario}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Button onClick={() => choose(true)} disabled={answer !== null} variant={answer === true ? (q.isLegal ? "default" : "destructive") : "outline"} className={cn("h-14 text-base", answer === true && q.isLegal && "bg-success hover:bg-success")}>
              <Check className="h-5 w-5"/> Legal
            </Button>
            <Button onClick={() => choose(false)} disabled={answer !== null} variant={answer === false ? (!q.isLegal ? "default" : "destructive") : "outline"} className={cn("h-14 text-base", answer === false && !q.isLegal && "bg-success hover:bg-success")}>
              <X className="h-5 w-5"/> Illegal
            </Button>
          </div>

          {answer !== null && (<div className={cn("rounded-xl p-4 animate-fade-in", answer === q.isLegal ? "bg-success-soft" : "bg-destructive/10")}>
              <p className="font-semibold mb-1">
                {answer === q.isLegal ? "✅ Correct!" : "❌ Not quite."}
              </p>
              <p className="text-sm">{q.explanation}</p>
              <Button onClick={next} className="mt-3 bg-gradient-primary shadow-glow">
                {idx + 1 >= questions.length ? "See results" : "Next question"}
              </Button>
            </div>)}
        </CardContent>
      </Card>
    </div>);
}
