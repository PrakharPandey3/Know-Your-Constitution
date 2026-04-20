import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Compass } from "lucide-react";
const NotFound = () => (<div className="container-app py-24 text-center space-y-5">
    <Compass className="h-12 w-12 mx-auto text-primary"/>
    <h1 className="font-display text-5xl font-bold">404</h1>
    <p className="text-muted-foreground">This page doesn't exist — but your rights still do.</p>
    <Button asChild className="bg-gradient-primary shadow-glow">
      <Link to="/">Back to home</Link>
    </Button>
  </div>);
export default NotFound;
