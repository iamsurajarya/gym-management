import Link from "next/link";
import { ArrowRight, Users, Activity, Dumbbell, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const portalModules = [
    {
      title: "Dashboard",
      description: "Overview of members, revenue, and alerts.",
      icon: <LayoutDashboard className="h-6 w-6 text-zinc-900" />,
      href: "/dashboard",
      color: "bg-blue-100",
    },
    {
      title: "Members",
      description: "Manage member profiles, plans, and renewals.",
      icon: <Users className="h-6 w-6 text-zinc-900" />,
      href: "/members",
      color: "bg-emerald-100",
    },
    {
      title: "Supplements",
      description: "Track protein and supplement inventory stock.",
      icon: <Activity className="h-6 w-6 text-zinc-900" />,
      href: "/supplements",
      color: "bg-amber-100",
    },
    {
      title: "Equipment",
      description: "Log gym equipment maintenance and condition.",
      icon: <Dumbbell className="h-6 w-6 text-zinc-900" />,
      href: "/equipment",
      color: "bg-purple-100",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      <main className="flex-1 container mx-auto px-4 py-16 max-w-5xl">
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <Badge className="bg-zinc-900 text-zinc-50 mb-4 px-3 py-1 text-sm font-medium hover:bg-zinc-800">
            Internal Portal
          </Badge>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-900 drop-shadow-sm">
            Zia Fitness <span className="text-muted-foreground">Manager</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mt-4">
            Manage your gym memberships, track your inventory, and monitor equipment maintenance from one unified dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {portalModules.map((module) => (
            <Link key={module.href} href={module.href} className="group outline-none">
              <div className="h-full border border-zinc-200/60 bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div className={`p-4 rounded-xl ${module.color} flex items-center justify-center`}>
                    {module.icon}
                  </div>
                  <Button variant="ghost" size="icon" className="group-hover:bg-zinc-100 rounded-full">
                    <ArrowRight className="h-5 w-5 text-zinc-400 group-hover:text-zinc-900 transition-colors" />
                  </Button>
                </div>
                <div className="mt-6">
                  <h3 className="text-2xl font-bold text-zinc-900">{module.title}</h3>
                  <p className="text-muted-foreground mt-2">{module.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

// Ensure the Badge is imported
import { Badge } from "@/components/ui/badge";
