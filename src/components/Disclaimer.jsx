import { Info } from "lucide-react";
export function Disclaimer() {
    return (<div className="bg-warning-soft border-t border-warning/30">
      <div className="container-app py-3 flex items-start gap-3 text-xs sm:text-sm text-warning-foreground">
        <Info className="h-4 w-4 flex-shrink-0 mt-0.5"/>
        <p>
          <strong>Disclaimer:</strong> This platform provides general legal information and is not a substitute for professional legal advice. For specific cases, please consult a qualified advocate.
        </p>
      </div>
    </div>);
}
