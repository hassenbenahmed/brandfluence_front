"use client";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import BreadCrumbList from "@/components/shared/BreadCrumbList";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, MoreVertical, UserPlus, Eye, CheckCircle, XCircle, Instagram, Loader2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { graphqlClient } from "@/lib/graphql-client";
import { GET_ALL_INFLUENCERS } from "@/lib/queries/admin-queries";
import { toast } from "sonner";

interface Influencer {
  id: string;
  pseudo: string;
  instagramUsername: string;
  localisation: string;
  user: {
    id: string;
    name: string;
    email: string;
    emailVerified: boolean;
  };
  selectedCategories: Array<{
    id: string;
    name: string;
  }>;
  instagramData: any;
  statistiquesGlobales: {
    nombreAbonnes: number;
    nombreAbonnements: number;
    nombrePublications: number;
    tauxEngagement: number;
  } | null;
}

const page = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [influencers, setInfluencers] = useState<Influencer[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch influencers from backend
  useEffect(() => {
    const fetchInfluencers = async () => {
      try {
        setLoading(true);
        const data = await graphqlClient.request(GET_ALL_INFLUENCERS);
        setInfluencers(data.allInfluencers || []);
      } catch (error) {
        console.error("Error fetching influencers:", error);
        toast.error("Failed to load influencers");
      } finally {
        setLoading(false);
      }
    };

    fetchInfluencers();
  }, []);

  const filteredInfluencers = influencers.filter(
    (influencer) =>
      influencer.pseudo?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      influencer.instagramUsername?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      influencer.user?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      influencer.selectedCategories?.some(cat => 
        cat.name?.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  const formatFollowers = (count: number | null | undefined) => {
    if (!count) return "0";
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  const getStatusColor = (emailVerified: boolean) => {
    return emailVerified 
      ? "border-emerald-500/30 text-emerald-400"
      : "border-yellow-500/30 text-yellow-400";
  };

  const getStatusText = (emailVerified: boolean) => {
    return emailVerified ? "Verified" : "Pending";
  };

  const verifiedCount = influencers.filter(i => i.user?.emailVerified).length;
  const pendingCount = influencers.filter(i => !i.user?.emailVerified).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1 h-10 bg-linear-to-b from-emerald-400 to-emerald-600 rounded-full" />
          <h1 className="text-3xl font-semibold text-white">
            Influencers Management
            <span className="text-sm font-medium text-emerald-400 ml-2">
              ({filteredInfluencers.length})
            </span>
          </h1>
        </div>
        <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
          <UserPlus className="mr-2 h-4 w-4" />
          Add Influencer
        </Button>
      </div>

      <BreadCrumbList
        breadCrumbs={[
          { label: "Dashboard", href: "/admin" },
          { label: "Influencers", href: "/admin/influencer" },
        ]}
      />

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-slate-900 border-emerald-500/10">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Verified</p>
                <p className="text-2xl font-bold text-emerald-400">
                  {verifiedCount}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-emerald-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-900 border-emerald-500/10">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Pending</p>
                <p className="text-2xl font-bold text-yellow-400">
                  {pendingCount}
                </p>
              </div>
              <Eye className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-900 border-emerald-500/10">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total</p>
                <p className="text-2xl font-bold text-slate-400">
                  {influencers.length}
                </p>
              </div>
              <XCircle className="h-8 w-8 text-slate-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="bg-slate-900 border-emerald-500/10">
        <CardHeader>
          <CardTitle className="text-white">Search Influencers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search by name, Instagram, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-slate-800 border-slate-700 text-white"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Influencers Table */}
      <Card className="bg-slate-900 border-emerald-500/10">
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-700 hover:bg-slate-800/50">
                <TableHead className="text-slate-400">Influencer</TableHead>
                <TableHead className="text-slate-400">Instagram</TableHead>
                <TableHead className="text-slate-400">Followers</TableHead>
                <TableHead className="text-slate-400">Category</TableHead>
                <TableHead className="text-slate-400">Status</TableHead>
                <TableHead className="text-slate-400 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInfluencers.map((influencer) => (
                <TableRow
                  key={influencer.id}
                  className="border-slate-700 hover:bg-slate-800/50"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-emerald-500/20 text-emerald-400">
                          {influencer.user?.name?.charAt(0) || influencer.pseudo?.charAt(0) || "?"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-white">{influencer.pseudo || influencer.user?.name || "N/A"}</p>
                        <p className="text-sm text-slate-400">{influencer.user?.email || "N/A"}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Instagram className="h-4 w-4" />
                      @{influencer.instagramUsername || "N/A"}
                    </div>
                  </TableCell>
                  <TableCell className="text-white font-medium">
                    {formatFollowers(influencer.statistiquesGlobales?.nombreAbonnes)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className="border-emerald-500/30 text-emerald-400"
                    >
                      {influencer.selectedCategories?.[0]?.name || "N/A"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={getStatusColor(influencer.user?.emailVerified || false)}
                    >
                      {getStatusText(influencer.user?.emailVerified || false)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          className="h-8 w-8 p-0 text-slate-400 hover:text-white"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="bg-slate-800 border-slate-700"
                      >
                        <DropdownMenuLabel className="text-slate-400">
                          Actions
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator className="bg-slate-700" />
                        <DropdownMenuItem className="text-slate-300 hover:bg-slate-700 hover:text-white cursor-pointer">
                          <Eye className="mr-2 h-4 w-4" />
                          View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-emerald-400 hover:bg-slate-700 hover:text-emerald-300 cursor-pointer">
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Verify
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-400 hover:bg-slate-700 hover:text-red-300 cursor-pointer">
                          <XCircle className="mr-2 h-4 w-4" />
                          Reject
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default page;
