import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24 text-center">
      <h1 className="text-6xl font-bold tracking-tight mb-4">
        Techieon <span className="text-primary">Agent</span>
      </h1>
      <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
        AI-powered lead generation and automated outreach. 
        Find leads, qualify them, and start conversations on autopilot.
      </p>
      
      <div className="flex gap-4">
        <Link href="/dashboard">
          <Button size="lg">Go to Dashboard</Button>
        </Link>
        <Link href="/login">
          <Button variant="outline" size="lg">Login</Button>
        </Link>
      </div>
    </div>
  );
}
