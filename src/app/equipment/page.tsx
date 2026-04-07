"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  Plus, 
  Wrench, 
  CheckCircle2, 
  AlertCircle, 
  Search,
  MoreVertical
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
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

// Mock Data
const MOCK_EQUIPMENT = [
  {
    id: "EQ-001",
    name: "Treadmill X-Pro",
    category: "Cardio",
    purchaseDate: "15-Jan-2025",
    condition: "Good",
    lastMaintenance: "12-Mar-2026",
  },
  {
    id: "EQ-002",
    name: "Dumbbell Set (5-50kg)",
    category: "Strength",
    purchaseDate: "20-Jan-2025",
    condition: "Good",
    lastMaintenance: "01-Mar-2026",
  },
  {
    id: "EQ-003",
    name: "Rowing Machine",
    category: "Cardio",
    purchaseDate: "10-Feb-2025",
    condition: "Maintenance Needed",
    lastMaintenance: "15-Jan-2026",
  },
  {
    id: "EQ-004",
    name: "Squat Rack Pro",
    category: "Strength",
    purchaseDate: "05-Jan-2025",
    condition: "Good",
    lastMaintenance: "20-Feb-2026",
  },
  {
    id: "EQ-005",
    name: "Elliptical Trainer",
    category: "Cardio",
    purchaseDate: "25-Mar-2025",
    condition: "Out of Order",
    lastMaintenance: "05-Sep-2025",
  },
];

export default function EquipmentPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEquipment = MOCK_EQUIPMENT.filter(eq => 
    eq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    eq.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getConditionBadge = (condition: string) => {
    switch (condition) {
      case "Good":
        return <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-none font-medium flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Good</Badge>;
      case "Maintenance Needed":
        return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 border-none font-medium flex items-center gap-1"><Wrench className="h-3 w-3" /> Needs Maintenance</Badge>;
      case "Out of Order":
        return <Badge className="bg-destructive/10 text-destructive hover:bg-destructive/10 border-none font-medium flex items-center gap-1"><AlertCircle className="h-3 w-3" /> Out of Order</Badge>;
      default:
        return <Badge variant="secondary">{condition}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50/50">
      <div className="container mx-auto py-8 px-4 max-w-6xl">
        {/* Header Section */}
        <div className="mb-8 space-y-4">
          <Link 
            href="/" 
            className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-zinc-900 transition-colors gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">Equipment Management</h1>
              <p className="text-muted-foreground mt-1">Track inventory, condition, and maintenance of gym equipment.</p>
            </div>
            <Dialog>
              <DialogTrigger render={<Button className="font-bold gap-2"><Plus className="h-4 w-4" /> Add New Equipment</Button>} />
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Add New Equipment</DialogTitle>
                  <DialogDescription>
                    Fill in the details for the new gym equipment.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">Name</Label>
                    <Input id="name" placeholder="Treadmill Pro" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="category" className="text-right">Category</Label>
                    <Select>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cardio">Cardio</SelectItem>
                        <SelectItem value="strength">Strength</SelectItem>
                        <SelectItem value="weights">Weights</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="p-date" className="text-right whitespace-nowrap">Purchase Date</Label>
                    <Input id="p-date" type="date" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="condition" className="text-right">Condition</Label>
                    <Select>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Current Condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="maintenance">Maintenance Needed</SelectItem>
                        <SelectItem value="out">Out of Order</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Save Equipment</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="shadow-sm border-zinc-200/60">
            <CardHeader className="pb-2">
              <CardDescription>Total Machines</CardDescription>
              <CardTitle className="text-3xl font-bold">52</CardTitle>
            </CardHeader>
          </Card>
          <Card className="shadow-sm border-zinc-200/60 overflow-hidden relative">
            <div className="absolute top-0 right-0 h-full w-1 bg-amber-500" />
            <CardHeader className="pb-2">
              <CardDescription>Needs Attention</CardDescription>
              <CardTitle className="text-3xl font-bold text-amber-600">3</CardTitle>
            </CardHeader>
          </Card>
          <Card className="shadow-sm border-zinc-200/60 overflow-hidden relative">
            <div className="absolute top-0 right-0 h-full w-1 bg-destructive" />
            <CardHeader className="pb-2">
              <CardDescription>Currently Down</CardDescription>
              <CardTitle className="text-3xl font-bold text-destructive">1</CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Table Section */}
        <Card className="shadow-none border-zinc-200/60 bg-white">
          <CardHeader className="border-b px-6 py-4">
            <div className="flex items-center justify-between gap-4">
              <CardTitle className="text-lg font-bold">Equipment Inventory</CardTitle>
              <div className="relative max-w-sm w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search equipment..." 
                  className="pl-10 h-9" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 overflow-auto">
            <Table>
              <TableHeader className="bg-zinc-50/50">
                <TableRow>
                  <TableHead className="w-[200px]">Equipment Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Condition</TableHead>
                  <TableHead>Last Maintained</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEquipment.length > 0 ? (
                  filteredEquipment.map((eq) => (
                    <TableRow key={eq.id} className="hover:bg-zinc-50/50 transition-colors">
                      <TableCell className="font-semibold">{eq.name}</TableCell>
                      <TableCell>{eq.category}</TableCell>
                      <TableCell>{getConditionBadge(eq.condition)}</TableCell>
                      <TableCell className="text-muted-foreground font-medium text-sm">{eq.lastMaintenance}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-zinc-900">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground font-medium">
                      No matching equipment found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
