"use client";
import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Search, Filter } from "lucide-react";
import { calculateBudgetRange } from "@/lib/utils";
import OfferCard from "./_components/OfferCard";

export interface Offer {
  id: string;
  title: string;
  objectif: string;
  influencerNumber: number;
  minBudget: string;
  maxBudget: string;
  startDate: string;
  endDate: string;
  requirement: string;
  createdAt: string;
  createdBy: {
    name: string;
    email: string;
  };
}

const mockOffers: Offer[] = [
  {
    id: "T2ZmZXJOb2RlOjE3",
    title: "Nouvelle Offre Test",
    objectif: "Promotion du produit",
    influencerNumber: 5,
    minBudget: "10000.00",
    maxBudget: "50000.00",
    startDate: "2025-01-01",
    endDate: "2025-02-01",
    requirement: "Avoir 10k followers",
    createdAt: "2025-11-15T10:56:13.354500+00:00",
    createdBy: {
      name: "admin",
      email: "admin@brandfluence.com",
    },
  },
  {
    id: "T2ZmZXJOb2RlOjE5",
    title: "Offre llll",
    objectif: "Promotion du produit",
    influencerNumber: 2,
    minBudget: "50000.00",
    maxBudget: "100000.00",
    startDate: "2025-11-01",
    endDate: "2026-02-01",
    requirement: "Avoir 10k followers",
    createdAt: "2025-11-16T19:30:28.490416+00:00",
    createdBy: {
      name: "admin",
      email: "admin@brandfluence.com",
    },
  },
  {
    id: "T2ZmZXJOb2RlOjE5",
    title: "Offre llll",
    objectif: "Promotion du produit",
    influencerNumber: 2,
    minBudget: "50000.00",
    maxBudget: "100000.00",
    startDate: "2025-11-01",
    endDate: "2026-02-01",
    requirement: "Avoir 10k followers",
    createdAt: "2025-11-16T19:30:28.490416+00:00",
    createdBy: {
      name: "admin",
      email: "admin@brandfluence.com",
    },
  },
  {
    id: "T2ZmZXJOb2RlOjE5",
    title: "Offre llll",
    objectif: "Promotion du produit",
    influencerNumber: 2,
    minBudget: "50000.00",
    maxBudget: "100000.00",
    startDate: "2025-11-01",
    endDate: "2026-02-01",
    requirement: "Avoir 10k followers",
    createdAt: "2025-11-16T19:30:28.490416+00:00",
    createdBy: {
      name: "admin",
      email: "admin@brandfluence.com",
    },
  },
];

export default function OffersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterObjectif, setFilterObjectif] = useState<string | null>(null);
  const [filterBudgetRange, setFilterBudgetRange] = useState<string | null>(
    null
  );

  const filteredOffers = useMemo(() => {
    return mockOffers.filter((offer) => {
      const matchSearch = offer.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchObjectif =
        !filterObjectif || offer.objectif === filterObjectif;
      const matchBudget =
        !filterBudgetRange ||
        calculateBudgetRange(offer.minBudget, offer.maxBudget) ===
          filterBudgetRange;

      return matchSearch && matchObjectif && matchBudget;
    });
  }, [searchQuery, filterObjectif, filterBudgetRange]);

  const uniqueObjectifs = [...new Set(mockOffers.map((o) => o.objectif))];

  return (
    <main>
      {/* Main Content */}
      <div className="mx-auto px-6 py-8">
        {/* Sidebar Filters */}
        <Card className="bg-slate-800/50 border-slate-700/50 p-6 mb-8 backdrop-blur-sm">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Search className="size-4 text-slate-400" />
              <Input
                placeholder="Search offers by title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 rounded-lg focus:border-green-500/50"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <Filter className="size-4 text-slate-400" />
                <span className="text-sm text-slate-400">Filters:</span>
              </div>

              <div className="flex gap-2 flex-wrap">
                {uniqueObjectifs.map((obj) => (
                  <button
                    key={obj}
                    onClick={() =>
                      setFilterObjectif(filterObjectif === obj ? null : obj)
                    }
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      filterObjectif === obj
                        ? "bg-green-600 text-white"
                        : "bg-slate-700/50 text-slate-300 hover:bg-slate-600/50"
                    }`}
                  >
                    {obj}
                  </button>
                ))}
              </div>

              <div className="flex gap-2 flex-wrap">
                {["under-25k", "25k-50k", "50k-100k", "over-100k"].map(
                  (range) => (
                    <button
                      key={range}
                      onClick={() =>
                        setFilterBudgetRange(
                          filterBudgetRange === range ? null : range
                        )
                      }
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        filterBudgetRange === range
                          ? "bg-green-600 text-white"
                          : "bg-slate-700/50 text-slate-300 hover:bg-slate-600/50"
                      }`}
                    >
                      {range === "under-25k" && "Under $25K"}
                      {range === "25k-50k" && "$25K - $50K"}
                      {range === "50k-100k" && "$50K - $100K"}
                      {range === "over-100k" && "Over $100K"}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </Card>

        {/* Grid Layout */}
        {filteredOffers.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {filteredOffers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        ) : (
          <Card className="bg-slate-800/50 border-slate-700/50 p-12 text-center backdrop-blur-sm">
            <p className="text-slate-400 text-lg">No offers found</p>
            <p className="text-slate-500 text-sm mt-2">
              Try adjusting your filters or search query
            </p>
          </Card>
        )}
      </div>
    </main>
  );
}
