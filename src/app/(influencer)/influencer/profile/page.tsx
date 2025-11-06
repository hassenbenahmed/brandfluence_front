"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { graphqlClient } from "@/lib/graphql-client";
import { DataType, QUERY } from "./_components/query";
import Loading from "@/app/loading";
import InfluencerProfileHeaderSection from "./_components/InfluencerProfileHeaderSection";
import InfluencerProfileNicheSection from "./_components/InfluencerProfileNicheSection";

export default function InfluencerProfile() {
  const [activeTab, setActiveTab] = useState("posts");
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);

  const { isFetching, data } = useQuery<DataType>({
    queryKey: ["influencerProfile"],
    queryFn: () => {
      return graphqlClient.request(QUERY);
    },
  });

  const handlePrevious = () => {
    // setCurrentCarouselIndex((prev) =>
    //   prev === 0 ? profileData.instagramReels.length - 1 : prev - 1
    // );
  };

  const handleNext = () => {
    // setCurrentCarouselIndex((prev) =>
    //   prev === profileData.instagramReels.length - 1 ? 0 : prev + 1
    // );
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
        {/* Profile Header Section */}
        <InfluencerProfileHeaderSection data={data!.myInfluencerProfile} />

        <InfluencerProfileNicheSection data={data!.myInfluencerProfile} />

        {/* Content Tabs */}
        <div className="mb-8">
          <div className="flex gap-4 border-b border-slate-700 mb-6">
            <button
              onClick={() => setActiveTab("posts")}
              className={`pb-3 px-2 font-semibold transition-colors ${
                activeTab === "posts"
                  ? "text-green-400 border-b-2 border-green-400"
                  : "text-slate-400"
              }`}
            >
              {/* Posts ({profileData.instagramPosts.length}) */}
            </button>
            <button
              onClick={() => setActiveTab("reels")}
              className={`pb-3 px-2 font-semibold transition-colors ${
                activeTab === "reels"
                  ? "text-green-400 border-b-2 border-green-400"
                  : "text-slate-400"
              }`}
            >
              {/* Reels ({profileData.instagramReels.length}) */}
            </button>
          </div>

          {/* Posts Grid */}
          {activeTab === "posts" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* {profileData.instagramPosts.map((post) => (
                <Card
                  key={post.id}
                  className="bg-slate-800 border-slate-700 overflow-hidden hover:border-green-400 transition-colors group cursor-pointer"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-slate-700">
                    <Image
                      src={post.imageUrl || "/placeholder.svg"}
                      alt={post.postName}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-slate-300 text-sm line-clamp-2 mb-3">
                      {post.postName}
                    </p>
                    <div className="flex items-center gap-4 text-slate-400 text-sm">
                      <div className="flex items-center gap-1">
                        <Heart size={16} />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle size={16} />
                        <span>{post.comments}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))} */}
            </div>
          )}

          {/* Reels Carousel */}
          {activeTab === "reels" && (
            <div className="relative">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* {profileData.instagramReels.map((reel) => (
                  <Card
                    key={reel.id}
                    className="bg-slate-800 border-slate-700 overflow-hidden hover:border-green-400 transition-colors group cursor-pointer"
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-slate-700">
                      <Image
                        src={reel.thumbnailUrl || "/placeholder.svg"}
                        alt="Reel"
                        fill
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition-colors">
                        <Play
                          size={48}
                          className="text-green-400 fill-green-400"
                        />
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-4 text-slate-400 text-sm">
                        <div className="flex items-center gap-1">
                          <Heart size={16} />
                          <span>{reel.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Play size={16} />
                          <span>{reel.views}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))} */}
              </div>
            </div>
          )}
        </div>

        {/* Social Networks */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">
            Social Networks
          </h2>
          <div className="space-y-4">
            {/* {profileData.reseauxSociaux.map((network, idx) => (
              <div key={idx} className="bg-slate-700/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-green-400">
                    {network.plateforme}
                  </h3>
                  <Button
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => window.open(network.urlProfil, "_blank")}
                  >
                    Visit Profile
                  </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm">Followers</p>
                    <p className="text-xl font-bold text-white">
                      {network.nombreAbonnes.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Engagement</p>
                    <p className="text-xl font-bold text-green-400">
                      {network.tauxEngagement}%
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Avg. Likes</p>
                    <p className="text-xl font-bold text-white">
                      {network.moyenneLikes}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Avg. Comments</p>
                    <p className="text-xl font-bold text-white">
                      {network.moyenneCommentaires}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Frequency</p>
                    <p className="text-xl font-bold text-white">
                      {network.frequencePublication}
                    </p>
                  </div>
                </div>
              </div>
            ))} */}
          </div>
        </div>

        {/* Content Types */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Content Types</h2>
          <div className="flex flex-wrap gap-3">
            {/* {profileData.typeContenu.map((type) => (
              <span
                key={type}
                className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold"
              >
                {type}
              </span>
            ))} */}
          </div>
        </div>
      </div>
    </section>
  );
}
