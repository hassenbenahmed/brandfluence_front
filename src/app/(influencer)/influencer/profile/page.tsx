"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { graphqlClient } from "@/lib/graphql-client";
import { DataType, QUERY } from "./_components/query";
import Loading from "@/app/loading";
import { useQueryState } from "nuqs";
import InfluencerProfileHeaderSection from "./_components/InfluencerProfileHeaderSection";
import InfluencerProfileNicheSection from "./_components/InfluencerProfileNicheSection";
import InfluencerProfileSocialNetworkSection from "./_components/InfluencerProfileSocialNetworkSection";
import InfluencerProfileContentTabSection from "./_components/InfluencerProfileContentTabSection";
import InfluencerProfileContentTypeSection from "./_components/InfluencerProfileContentTypeSection";

export default function InfluencerProfile() {
  const [activeTab, setActiveTab] = useQueryState("content-type");

  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);
  const { isFetching, data } = useQuery<DataType>({
    queryKey: ["influencerProfile"],
    queryFn: () => {
      return graphqlClient.request(QUERY);
    },
  });

  useEffect(() => {
    if (!activeTab) {
      setActiveTab("posts");
    }
  }, [activeTab, setActiveTab]);

  const handlePrevious = () => {
    setCurrentCarouselIndex((prev) => {
      const length = data?.myInfluencerProfile?.instagramReels?.length ?? 0;
      if (length === 0) return 0;
      return prev === 0 ? length - 1 : prev - 1;
    });
  };

  const handleNext = () => {
    setCurrentCarouselIndex((prev) => {
      const length = data?.myInfluencerProfile?.instagramReels?.length ?? 0;
      if (length === 0) return 0;
      return prev === length - 1 ? 0 : prev + 1;
    });
  };

  if (isFetching) {
    return <Loading />;
  }

  return (
    <section className="min-h-screen pageBackgroundColor">
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-green-400">Profile</h1>
          <Button
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
          >
            Edit Profile
          </Button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <InfluencerProfileHeaderSection
          data={data?.myInfluencerProfile || null}
        />

        <InfluencerProfileNicheSection
          data={data?.myInfluencerProfile || null}
        />

        <InfluencerProfileContentTabSection
          data={data?.myInfluencerProfile || null}
          active={activeTab || "posts"}
          setActiveTab={setActiveTab}
        />

        <InfluencerProfileSocialNetworkSection
          data={data?.myInfluencerProfile || null}
        />

        <InfluencerProfileContentTypeSection
          data={data?.myInfluencerProfile || null}
        />
      </div>
    </section>
  );
}
