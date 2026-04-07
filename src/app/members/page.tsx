"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  Plus, 
  Search, 
  Filter, 
  UserPlus, 
  CheckCircle2, 
  Clock, 
  AlertCircle 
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
import { Input } from "@/components/ui/input";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

export default function MembersPage() {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    full_name: "",
    phone_number: "",
    email: "",
    age: "",
    gender: "Male",
    address: "",
    membership_plan: "Monthly",
    plan_duration: "30",
    plan_start_date: new Date().toISOString().split('T')[0],
    plan_end_date: "",
    payment_status: "Pending",
    notes: ""
  });

  useEffect(() => {
    fetchMembers();
  }, []);

  // Auto-calculate end date
  useEffect(() => {
    if (formData.plan_start_date && formData.plan_duration) {
      const start = new Date(formData.plan_start_date);
      const duration = parseInt(formData.plan_duration);
      if (!isNaN(duration)) {
        const end = new Date(start);
        end.setDate(start.getDate() + duration);
        setFormData(prev => ({ ...prev, plan_end_date: end.toISOString().split('T')[0] }));
      }
    }
  }, [formData.plan_start_date, formData.plan_duration, formData.membership_plan]);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/members");
      const data = await res.json();
      setMembers(data.data || []);
    } catch (err) {
      toast.error("Failed to fetch members");
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/members", {
        method: "POST",
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        toast.success("Member added successfully");
        fetchMembers();
        // Reset form
      } else {
        toast.error("Failed to add member");
      }
    } catch (err) {
      toast.error("An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredMembers = useMemo(() => {
    return members.filter(m => 
      m.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.phone_number?.includes(searchTerm)
    );
  }, [members, searchTerm]);

  // Specific Categorizations (Mocked Logic For Display)
  const activeMembers = filteredMembers.filter(m => m.payment_status === "Paid");
  const pendingMembers = filteredMembers.filter(m => m.payment_status === "Pending");
  const nearExpiry = filteredMembers.filter(m => {
    // Mock 15 day logic: In real app compare plan_end_date
    return m.membership_plan === "Monthly"; 
  });

  const MemberGrid = ({ data }: { data: any[] }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
      {data.map((m: any) => (
        <Card key={m.ID} className="overflow-hidden hover:shadow-lg transition-all duration-300 border-zinc-200/50">
          <CardHeader className="pb-3 border-b bg-zinc-50/50">
            <div className="flex justify-between items-start gap-4">
              <div className="truncate">
                <CardTitle className="text-xl font-bold truncate">{m.full_name}</CardTitle>
                <CardDescription className="mt-1 truncate">{m.email}</CardDescription>
              </div>
              <Badge variant={m.payment_status === "Paid" ? "default" : "secondary"} className={m.payment_status === "Paid" ? "bg-emerald-100 text-emerald-800 border-none shrink-0" : "shrink-0"}>
                {m.payment_status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-4 text-sm space-y-2.5">
            <div className="flex justify-between items-center text-zinc-600">
               <div className="flex items-center gap-2"><Clock className="h-3 w-3" /> Phone</div>
               <span className="font-medium text-zinc-900">{m.phone_number}</span>
            </div>
            <div className="flex justify-between items-center text-zinc-600">
               <div className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3" /> Plan</div>
               <span className="font-medium text-zinc-900">{m.membership_plan}</span>
            </div>
            <div className="flex justify-between items-center text-zinc-600">
               <div className="flex items-center gap-2"><AlertCircle className="h-3 w-3" /> Ends</div>
               <span className="font-medium text-destructive">{m.plan_end_date}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-50/50">
      <div className="container mx-auto py-8 px-4 max-w-7xl">
        <div className="mb-8 space-y-4">
          <Link 
            href="/" 
            className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-zinc-900 transition-colors gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portal
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">Member Management</h1>
              <p className="text-muted-foreground mt-1">Add, track and manage gym membership lifecycle.</p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search members..." 
                  className="pl-10 h-10 w-full shadow-sm bg-white" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <Dialog>
                <DialogTrigger render={<Button className="font-bold gap-2 h-10 shadow-lg bg-zinc-900 hover:bg-zinc-800"><UserPlus className="h-4 w-4" /> New Member</Button>} />
                <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-hidden flex flex-col">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">Registration Form</DialogTitle>
                    <DialogDescription>Create a new member profile and assign a membership plan.</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddMember} className="scroll-area-container overflow-y-auto flex-1 px-1 pr-6 py-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="fname">Full Name</Label>
                          <Input id="fname" value={formData.full_name} onChange={e => setFormData(p => ({ ...p, full_name: e.target.value }))} placeholder="John Doe" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fphone">Phone Number</Label>
                          <Input id="fphone" value={formData.phone_number} onChange={e => setFormData(p => ({ ...p, phone_number: e.target.value }))} placeholder="+1234567890" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="femail">Email Address</Label>
                          <Input id="femail" type="email" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} placeholder="email@example.com" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div className="space-y-2">
                            <Label htmlFor="fage">Age</Label>
                            <Input id="fage" type="number" value={formData.age} onChange={e => setFormData(p => ({ ...p, age: e.target.value }))} placeholder="25" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="fgender">Gender</Label>
                            <Select value={formData.gender} onValueChange={v => setFormData(p => ({ ...p, gender: v as string }))}>
                              <SelectTrigger id="fgender">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Male">Male</SelectItem>
                                <SelectItem value="Female">Female</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="faddr">Address</Label>
                            <Input id="faddr" value={formData.address} onChange={e => setFormData(p => ({ ...p, address: e.target.value }))} placeholder="123 Street, City" />
                          </div>
                      </div>

                      <div className="space-y-4">
                         <div className="space-y-2">
                          <Label htmlFor="fplan">Membership Plan</Label>
                          <Select value={formData.membership_plan} onValueChange={v => setFormData(p => ({ ...p, membership_plan: v as string }))}>
                            <SelectTrigger id="fplan">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Monthly">Monthly</SelectItem>
                              <SelectItem value="Quarterly">Quarterly</SelectItem>
                              <SelectItem value="Half-Yearly">Half-Yearly</SelectItem>
                              <SelectItem value="Yearly">Yearly</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fdur">Duration (Days)</Label>
                          <Input id="fdur" type="number" value={formData.plan_duration} onChange={e => setFormData(p => ({ ...p, plan_duration: e.target.value }))} placeholder="30" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div className="space-y-2">
                            <Label>Start Date</Label>
                            <Input type="date" value={formData.plan_start_date} onChange={e => setFormData(p => ({ ...p, plan_start_date: e.target.value }))} />
                          </div>
                          <div className="space-y-2">
                            <Label>End Date</Label>
                            <Input type="date" value={formData.plan_end_date} readOnly className="bg-zinc-50 border-dashed" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Payment Status</Label>
                          <Select value={formData.payment_status} onValueChange={v => setFormData(p => ({ ...p, payment_status: v as string }))}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Paid">Paid</SelectItem>
                              <SelectItem value="Pending">Pending</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fnotes">Notes</Label>
                          <Input id="fnotes" value={formData.notes} onChange={e => setFormData(p => ({ ...p, notes: e.target.value }))} placeholder="Optional details..." />
                        </div>
                      </div>
                    </div>
                    <DialogFooter className="mt-8">
                       <Button type="button" variant="outline" onClick={() => {}}>Cancel</Button>
                       <Button type="submit" disabled={isSubmitting} className="font-bold">
                         {isSubmitting ? "Processing..." : "Register Member"}
                       </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <div className="flex items-center justify-between">
            <TabsList className="h-11 p-1 bg-zinc-100/80">
              <TabsTrigger value="all" className="font-bold h-9">All Members ({filteredMembers.length})</TabsTrigger>
              <TabsTrigger value="active" className="font-bold h-9">Active ({activeMembers.length})</TabsTrigger>
              <TabsTrigger value="pending" className="font-bold h-9">Pending ({pendingMembers.length})</TabsTrigger>
              <TabsTrigger value="expiry" className="font-bold h-9 text-amber-600">Nearing Expiry</TabsTrigger>
            </TabsList>
            <Button variant="ghost" size="sm" className="font-bold gap-2 text-muted-foreground"><Filter className="h-3 w-3" /> Filters</Button>
          </div>

          <TabsContent value="all">
            {loading ? <div className="text-center py-20 font-medium text-muted-foreground">Fetching records from Zoho...</div> : <MemberGrid data={filteredMembers} />}
          </TabsContent>
          <TabsContent value="active">
            <MemberGrid data={activeMembers} />
          </TabsContent>
          <TabsContent value="pending">
             <MemberGrid data={pendingMembers} />
          </TabsContent>
          <TabsContent value="expiry">
             <MemberGrid data={nearExpiry} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
