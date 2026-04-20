import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2, Scale } from "lucide-react";
import { toast } from "sonner";
export default function Signup() {
    const { signUp } = useAuth();
    const nav = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [busy, setBusy] = useState(false);
    const submit = async (e) => {
        e.preventDefault();
        if (password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }
        setBusy(true);
        try {
            await signUp(email, password, name);
            toast.success("Account created!");
            nav("/dashboard", { replace: true });
        }
        catch (e) {
            toast.error(e.code === "auth/email-already-in-use" ? "Email already registered" : (e.message || "Signup failed"));
        }
        finally {
            setBusy(false);
        }
    };
    return (<div className="container-app py-12 sm:py-20 flex justify-center">
      <Card className="w-full max-w-md shadow-elevated bg-gradient-card animate-scale-in">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow">
            <Scale className="h-6 w-6 text-primary-foreground"/>
          </div>
          <CardTitle className="font-display text-2xl">Create your account</CardTitle>
          <CardDescription>Free forever — bookmark laws and track your queries</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" required value={name} onChange={(e) => setName(e.target.value)}/>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}/>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}/>
            </div>
            <Button type="submit" disabled={busy} className="w-full bg-gradient-primary shadow-glow">
              {busy && <Loader2 className="h-4 w-4 animate-spin"/>} Create account
            </Button>
            <p className="text-sm text-center text-muted-foreground">
              Already have one? <Link to="/login" className="text-primary font-medium hover:underline">Log in</Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>);
}
