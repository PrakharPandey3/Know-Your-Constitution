import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2, Scale } from "lucide-react";
import { toast } from "sonner";
export default function Login() {
    const { signIn } = useAuth();
    const nav = useNavigate();
    const loc = useLocation();
    const from = loc.state?.from || "/dashboard";
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [busy, setBusy] = useState(false);
    const submit = async (e) => {
        e.preventDefault();
        setBusy(true);
        try {
            await signIn(email, password);
            toast.success("Welcome back!");
            nav(from, { replace: true });
        }
        catch (e) {
            toast.error(e.code === "auth/invalid-credential" ? "Invalid email or password" : (e.message || "Login failed"));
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
          <CardTitle className="font-display text-2xl">Welcome back</CardTitle>
          <CardDescription>Log in to access your dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}/>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)}/>
            </div>
            <Button type="submit" disabled={busy} className="w-full bg-gradient-primary shadow-glow">
              {busy && <Loader2 className="h-4 w-4 animate-spin"/>} Log in
            </Button>
            <p className="text-sm text-center text-muted-foreground">
              No account? <Link to="/signup" className="text-primary font-medium hover:underline">Create one</Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>);
}
