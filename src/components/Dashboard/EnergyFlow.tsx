import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Sun, Wind, Battery } from "lucide-react";

export function EnergyFlow() {
  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-primary" />
          Real-Time Energy Flow
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
          {/* Solar */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center">
              <Sun className="w-8 h-8 text-accent" />
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Solar</p>
              <p className="text-2xl font-bold text-accent">12.5 kW</p>
              <p className="text-xs text-muted-foreground">↑ 8% from avg</p>
            </div>
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-accent rounded-full animate-pulse" style={{ width: "75%" }} />
            </div>
          </div>

          {/* Wind */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center glow-primary">
              <Wind className="w-8 h-8 text-primary" />
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Wind</p>
              <p className="text-2xl font-bold text-primary">8.2 kW</p>
              <p className="text-xs text-muted-foreground">↓ 3% from avg</p>
            </div>
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full animate-pulse" style={{ width: "60%" }} />
            </div>
          </div>

          {/* Storage */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-secondary/20 border-2 border-secondary flex items-center justify-center glow-secondary">
              <Battery className="w-8 h-8 text-secondary" />
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Storage</p>
              <p className="text-2xl font-bold text-secondary">85%</p>
              <p className="text-xs text-muted-foreground">Charging</p>
            </div>
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-secondary rounded-full" style={{ width: "85%" }} />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
