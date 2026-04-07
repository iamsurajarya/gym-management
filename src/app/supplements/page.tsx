"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  Plus, 
  Package, 
  ShoppingBag, 
  AlertTriangle, 
  Search,
  Filter,
  ArrowUpDown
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
const MOCK_SUPPLEMENTS = [
  {
    id: "SUP-001",
    name: "Optimum Nutrition Whey Gold Standard",
    category: "Protein",
    brand: "ON",
    price: "₹6,499",
    stock: 12,
    description: "High-quality whey protein isolate.",
  },
  {
    id: "SUP-002",
    name: "C4 Original Pre-Workout",
    category: "Pre-workout",
    brand: "Cellucor",
    price: "₹2,199",
    stock: 5,
    description: "Explosive energy and pump.",
  },
  {
    id: "SUP-003",
    name: "Animal Pak Multi-Vitamin",
    category: "Vitamins",
    brand: "AnimalPak",
    price: "₹3,299",
    stock: 3,
    description: "The complete performance multivitamin pack.",
  },
  {
    id: "SUP-004",
    name: "Creatine Monohydrate",
    category: "Creatine",
    brand: "MuscleTech",
    price: "₹1,499",
    stock: 0,
    description: "Pure micronized creatine.",
  },
  {
    id: "SUP-005",
    name: "BCAAs Energized",
    category: "Intra-workout",
    brand: "Scivation",
    price: "₹1,899",
    stock: 20,
    description: "Essential amino acids with caffeine.",
  },
];

export default function SupplementsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSupps = MOCK_SUPPLEMENTS.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStockBadge = (stock: number) => {
    if (stock === 0) {
      return <Badge className="bg-destructive/10 text-destructive border-none font-medium flex items-center gap-1"><AlertTriangle className="h-3 w-3" /> Out of Stock</Badge>;
    }
    if (stock < 5) {
      return <Badge className="bg-amber-100 text-amber-800 border-none font-medium flex items-center gap-1"><Filter className="h-3 w-3" /> Low Stock ({stock})</Badge>;
    }
    return <Badge className="bg-emerald-100 text-emerald-800 border-none font-medium">{stock} In Stock</Badge>;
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
              <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900">Supplements Inventory</h1>
              <p className="text-muted-foreground mt-1">Manage stock, brands, and performance of supplements.</p>
            </div>
            <Dialog>
              <DialogTrigger render={<Button className="font-bold gap-2"><Plus className="h-4 w-4" /> Add Product</Button>} />
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Add New Product</DialogTitle>
                  <DialogDescription>
                    Enter product details to update the inventory.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="s-name" className="text-right">Name</Label>
                    <Input id="s-name" placeholder="Whey Protein" className="col-span-3" />
                  </div>
                   <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="s-brand" className="text-right">Brand</Label>
                    <Input id="s-brand" placeholder="ON" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="s-category" className="text-right">Category</Label>
                    <Select>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Selection Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="protein">Protein</SelectItem>
                        <SelectItem value="pre">Pre-workout</SelectItem>
                        <SelectItem value="vitamins">Vitamins</SelectItem>
                        <SelectItem value="creatine">Creatine</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="s-stock" className="text-right">Stock</Label>
                    <Input id="s-stock" type="number" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="s-price" className="text-right">Price</Label>
                    <Input id="s-price" placeholder="6,499" className="col-span-3" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Save Product</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="shadow-sm border-zinc-200/60">
            <CardHeader className="pb-2">
              <CardDescription>Active Items</CardDescription>
              <CardTitle className="text-3xl font-bold flex items-center justify-between">
                <span>32</span>
                <Package className="h-6 w-6 text-muted-foreground opacity-20" />
              </CardTitle>
            </CardHeader>
          </Card>
          <Card className="shadow-sm border-zinc-200/60 overflow-hidden relative">
            <div className="absolute top-0 right-0 h-full w-1 bg-amber-500" />
            <CardHeader className="pb-2">
              <CardDescription>Low Stocks Alert</CardDescription>
              <CardTitle className="text-3xl font-bold text-amber-600 flex items-center justify-between">
                <span>2</span>
                <AlertTriangle className="h-6 w-6 opacity-20" />
              </CardTitle>
            </CardHeader>
          </Card>
          <Card className="shadow-sm border-zinc-200/60 overflow-hidden relative">
           <div className="absolute top-0 right-0 h-full w-1 bg-destructive" />
            <CardHeader className="pb-2">
              <CardDescription>Out of Stock</CardDescription>
              <CardTitle className="text-3xl font-bold text-destructive flex items-center justify-between">
                <span>1</span>
                <ShoppingBag className="h-6 w-6 opacity-20" />
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Table Section */}
        <Card className="shadow-none border-zinc-200/60 bg-white">
          <CardHeader className="border-b px-6 py-4">
             <div className="flex items-center justify-between gap-4">
              <CardTitle className="text-lg font-bold">Protein & Supplements</CardTitle>
              <div className="relative max-w-sm w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search products or brands..." 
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
                  <TableHead className="w-[300px]">Product Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Brand</TableHead>
                  <TableHead className="flex items-center gap-1 cursor-default">Price <ArrowUpDown className="h-3 w-3" /></TableHead>
                  <TableHead>Stock Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSupps.length > 0 ? (
                  filteredSupps.map((supp) => (
                    <TableRow key={supp.id} className="hover:bg-zinc-50/50 transition-colors">
                      <TableCell className="font-semibold space-y-0.5">
                        <div>{supp.name}</div>
                        <div className="text-xs font-normal text-muted-foreground">{supp.description}</div>
                      </TableCell>
                      <TableCell>{supp.category}</TableCell>
                      <TableCell className="font-medium text-zinc-600">{supp.brand}</TableCell>
                      <TableCell className="font-bold text-zinc-900">{supp.price}</TableCell>
                      <TableCell>{getStockBadge(supp.stock)}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground font-medium">
                      No matching products found.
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
