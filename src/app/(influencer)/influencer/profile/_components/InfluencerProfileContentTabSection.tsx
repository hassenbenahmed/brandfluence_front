import { Influencer } from "@/app/types";
import { Card } from "@/components/ui/card";
import { Heart, MessageCircle, Play } from "lucide-react";
import Image from "next/image";

interface Props {
  active: string;
  setActiveTab: (tab: string) => void;
  data: Influencer | null;
}
const InfluencerProfileContentTabSection = (props: Props) => {
  const { active, setActiveTab, data } = props;
  return (
    <div className="mb-8">
      <div className="flex gap-4 border-b border-slate-700 mb-6">
        <button
          onClick={() => setActiveTab("posts")}
          className={`pb-3 px-2 font-semibold transition-colors ${
            active === "posts"
              ? "text-green-400 border-b-2 border-green-400"
              : "text-slate-400"
          }`}
        >
          Posts ({data?.instagramPosts.length})
        </button>
        <button
          onClick={() => setActiveTab("reels")}
          className={`pb-3 px-2 font-semibold transition-colors ${
            active === "reels"
              ? "text-green-400 border-b-2 border-green-400"
              : "text-slate-400"
          }`}
        >
          Reels ({data?.instagramReels.length})
        </button>
      </div>

      {/* Posts Grid */}
      {active === "posts" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {data?.instagramPosts.map((post) => (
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
                  unoptimized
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
          ))}
        </div>
      )}

      {/* Reels Carousel */}
      {active === "reels" && (
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {data?.instagramReels.map((reel) => (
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
                    unoptimized
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition-colors">
                    <Play size={48} className="text-green-400 fill-green-400" />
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
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default InfluencerProfileContentTabSection;
