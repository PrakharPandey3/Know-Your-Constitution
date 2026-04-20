import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";
export function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();
    const loc = useLocation();
    if (loading) {
        return (<div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary"/>
      </div>);
    }
    if (!user)
        return <Navigate to="/login" replace state={{ from: loc.pathname }}/>;
    return children;
}
