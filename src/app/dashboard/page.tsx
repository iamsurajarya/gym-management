"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  Users, 
  TrendingUp, 
  Calendar, 
  AlertTriangle, 
  ArrowUpRight, 
  Package, 
  Wrench,
  Clock,
  ChevronRight
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function DashboardPage() {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/members")
      .then(res => res.json())
      .then(data => {
        setMembers(data.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const stats = [
    { title: "Total Members", value: members.length || "0", subValue: "+12% from last month", icon: <Users className="h-4 w-4 text-emerald-600" />, color: "bg-emerald-50 text-emerald-600 border-emerald-100" },
    { title: "Active Plans", value: "148", subValue: "8 currently expired", icon: <TrendingUp className="h-4 w-4 text-blue-600" />, color: "bg-blue-50 text-blue-600 border-blue-100" },
    { title: "Upcoming Renewals", value: "24", subValue: "Next 15 days", icon: <Calendar className="h-4 w-4 text-purple-600" />, color: "bg-purple-50 text-purple-600 border-purple-100" },
    { title: "Revenue", value: "₹4.2L", subValue: "-₹12k this week", icon: <ArrowUpRight className="h-4 w-4 text-zinc-600" />, color: "bg-zinc-100 text-zinc-600 border-zinc-200" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50/50">
      <div className="container mx-auto py-8 px-4 max-w-6xl">
        <div className="mb-10 space-y-4">
           <Link 
            href="/" 
            className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-zinc-900 transition-colors gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portal
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">Operations Dashboard</h1>
              <p className="text-muted-foreground mt-1">Real-time overview of members, inventory, and maintenance.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="h-9 font-medium">Download Report</Button>
              <Button className="h-9 font-bold bg-zinc-900 hover:bg-zinc-800">Refresh Data</Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <Card key={i} className={`shadow-sm border border-zinc-200/60 overflow-hidden relative group`}>
               <div className={`absolute top-0 right-0 h-1 w-full bg-zinc-200 group-hover:bg-zinc-400 transition-colors opacity-10`} />
              <CardHeader className="pb-2 space-y-0">
                <div className="flex items-center justify-between">
                  <CardDescription className="font-medium">{stat.title}</CardDescription>
                  <div className={`p-1.5 rounded-md ${stat.color} border`}>
                    {stat.icon}
                  </div>
                </div>
                <CardTitle className="text-3xl font-bold mt-1 tracking-tight">{stat.value}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground font-medium">{stat.subValue}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Feed Section */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-none border-zinc-200/60 bg-white">
              <CardHeader className="flex flex-row items-center justify-between border-b px-6 py-4">
                <div>
                  <CardTitle className="text-lg font-bold">Recent Members</CardTitle>
                  <CardDescription>Latest registrations in Zia Fitness</CardDescription>
                </div>
                <Button variant="ghost" size="sm" render={<Link href="/members" className="text-sm font-medium gap-1">All Members <ChevronRight className="h-3 w-3" /></Link>} />
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[380px]">
                  <div className="divide-y">
                    {loading ? (
                      <div className="flex items-center justify-center h-full p-8 text-muted-foreground">Loading members...</div>
                    ) : members.length > 0 ? (
                      members.slice(0, 10).map((m, i) => (
                        <div key={i} className="flex items-center justify-between p-4 hover:bg-zinc-50 transition-colors">
                          <div className="flex items-center gap-3 truncate pr-4">
                            <div className="h-10 w-10 rounded-full bg-zinc-100 flex items-center justify-center font-bold text-zinc-600 shrink-0">
                                {m.full_name?.charAt(0)}
                            </div>
                            <div className="truncate">
                              <p className="font-bold text-zinc-900 truncate">{m.full_name}</p>
                              <p className="text-xs text-muted-foreground truncate">{m.email}</p>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1 shrink-0">
                            <Badge variant="outline" className="text-[10px] font-bold px-1.5 h-5">{m.membership_plan}</Badge>
                            <span className="text-[10px] font-medium text-muted-foreground">{m.joining_date}</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-8 text-center text-muted-foreground">No records found.</div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <Card className="shadow-none border-zinc-200 bg-white">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-amber-500" />
                    <CardTitle className="text-base font-bold">Low Stock Alert</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: "Whey Protein (ON)", stock: "2 items left" },
                    { name: "Creatine Monohydrate", stock: "Out of Stock" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between border-b border-zinc-50 pb-3 last:border-0 last:pb-0">
                      <span className="text-sm font-medium text-zinc-700">{item.name}</span>
                      <Badge variant="secondary" className="text-[10px] font-bold bg-amber-50 text-amber-700 border-amber-100">{item.stock}</Badge>
                    </div>
                  ))}
                  <Button variant="link" size="sm" className="p-0 h-auto font-bold text-zinc-900 underline-offset-4" render={<Link href="/supplements">Go to Inventory</Link>} />
                </CardContent>
               </Card>

               <Card className="shadow-none border-zinc-200 bg-white">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Wrench className="h-4 w-4 text-blue-500" />
                    <CardTitle className="text-base font-bold">Machine Maintenance</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: "Rowing Machine", status: "Overdue" },
                    { name: "Elliptical XL", status: "In Progress" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between border-b border-zinc-50 pb-3 last:border-0 last:pb-0">
                      <span className="text-sm font-medium text-zinc-700">{item.name}</span>
                      <Badge variant="secondary" className="text-[10px] font-bold bg-blue-50 text-blue-700 border-blue-100">{item.status}</Badge>
                    </div>
                  ))}
                   <Button variant="link" size="sm" className="p-0 h-auto font-bold text-zinc-900 underline-offset-4" render={<Link href="/equipment">View All Equipment</Link>} />
                </CardContent>
               </Card>
            </div>
          </div>

          {/* Side Panel Alerts */}
          <div className="space-y-6">
            <Card className="shadow-none border-none bg-zinc-900 text-zinc-50 overflow-hidden relative">
              <div className="absolute -right-6 -top-6 h-32 w-32 bg-zinc-800 rounded-full blur-3xl opacity-20" />
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4 text-emerald-400" />
                  <span className="text-[10px] uppercase font-black tracking-widest text-emerald-400 opacity-80">Pending Renewals</span>
                </div>
                <CardTitle className="text-xl font-extrabold leading-tight">Next 15 Days Action Plan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-zinc-800/50 rounded-xl p-4 border border-zinc-700/30">
                  <p className="text-2xl font-black text-white">42</p>
                  <p className="text-xs text-zinc-400 mt-1 font-medium">Memberships are expiring. Automated reminders have been sent.</p>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "Alex Turner", date: "Expires in 2 days" },
                    { name: "Sara Kim", date: "Expires tomorrow" },
                    { name: "Tom Wilson", date: "Expires in 5 days" }
                  ].map((ex, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <span className="font-bold">{ex.name}</span>
                      <span className="text-xs text-zinc-500">{ex.date}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-none border-zinc-200 border-dashed bg-transparent">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-destructive" /> Needs Urgent Review
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="rounded-lg p-3 bg-red-50 border border-red-100 flex items-start gap-2">
                   <div className="h-2 w-2 rounded-full bg-red-600 mt-1.5 animate-pulse shrink-0" />
                   <div>
                     <p className="text-xs font-bold text-red-900">Payment Gateway Disconnected</p>
                     <p className="text-[10px] text-red-700 mt-0.5">Zoho Creator workflow failed to sync transaction logs at 14:22 PM.</p>
                   </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
