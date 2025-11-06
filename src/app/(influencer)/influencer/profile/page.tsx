"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, MessageCircle, Play } from "lucide-react";
import InfluencerProfileStat from "./_components/InfluencerProfileStat";
import InfluencerProfileLanguageChip from "./_components/InfluencerProfileLanguageChip";

export default function InfluencerProfile() {
  const [activeTab, setActiveTab] = useState("posts");
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);

  // Mock data from the JSON
  const profileData = {
    pseudo: "Dalel🦋",
    instagramUsername: "dalel__dalou",
    biography:
      "📍 Créatrice de contenu | Tunisie  \n🎥 Lifestyle • Mode • Vlogs  \n💖 Spread good vibes only  ♊️\n💌 Collabs & pro : dalelloussaief9@gmail.com",
    localisation: "Korba, Tunisia",
    profileImage:
      "https://res.cloudinary.com/dnvjmv2ve/image/upload/v1761941097/vghfjwm2hswh04puo52n.jpg",
    disponibiliteCollaboration: "DISPONIBLE",
    langues: ["Italian", "Chinese"],
    typeContenu: ["Stories", "Live", "Photo", "Video"],
    reseauxSociaux: [
      {
        plateforme: "INSTAGRAM",
        nombreAbonnes: 3200,
        tauxEngagement: 50,
        moyenneLikes: 155,
        moyenneCommentaires: 15,
        moyenneVues: 158,
        frequencePublication: "HEBDOMADAIRE",
        urlProfil: "https://instagram.com/dalel__dalou",
      },
    ],
    selectedCategories: [
      {
        name: "Lifestyle",
        description: "Daily vlogs, life hacks, and personal experiences",
      },
      {
        name: "Luxury Travel",
        description: "High-end travel experiences and luxury destinations",
      },
      {
        name: "Gaming",
        description: "Video games, gaming content, and esports",
      },
      {
        name: "Photography",
        description: "Photography tips, camera reviews, and editing tutorials",
      },
    ],
    instagramPosts: [
      {
        id: "post1",
        imageUrl:
          "https://scontent-vie1-1.cdninstagram.com/v/t51.82787-15/558081349_18157892491381017_5231046030362107706_n.jpg",
        likes: 27,
        comments: 0,
        postName: "🫣🫣🫣🤫🤫 #GeminiByGoogle #FutureOfAI",
        code: "DPQ2j4ziBrI",
      },
      {
        id: "post2",
        imageUrl:
          "https://scontent-vie1-1.cdninstagram.com/v/t51.82787-15/550858056_18156064084381017_7767524244099972624_n.jpg",
        likes: 4,
        comments: 0,
        postName: "⏳⏳⏳⏲️ #Time #Moment",
        code: "DOtFOs-iKeP",
      },
      {
        id: "post3",
        imageUrl:
          "https://scontent-vie1-1.cdninstagram.com/v/t51.82787-15/548248078_18155701423381017_2370617340472802974_n.jpg",
        likes: 39,
        comments: 3,
        postName: "✨ Vivre chaque instant comme une œuvre d'art",
        code: "DOmUDd0CAu9",
      },
      {
        id: "post4",
        imageUrl:
          "https://scontent-vie1-1.cdninstagram.com/v/t51.82787-15/526028747_18151288657381017_3432540831530290470_n.jpg",
        likes: 23,
        comments: 2,
        postName: "Sois toi-même. Les autres sont déjà pris 🦋",
        code: "DMswbDetjua",
      },
    ],
    instagramReels: [
      {
        id: "reel1",
        thumbnailUrl:
          "https://scontent-vie1-1.cdninstagram.com/v/t51.71878-15/497299153_1167070598796998_1093947224660197718_n.jpg",
        views: 259,
        likes: 7,
        code: "DJjc-VFIZ5s",
      },
      {
        id: "reel2",
        thumbnailUrl:
          "https://scontent-vie1-1.cdninstagram.com/v/t51.75761-15/471795686_18131017345381017_5825164728690157755_n.jpg",
        views: 376,
        likes: 21,
        code: "DENLuC-IOfX",
      },
      {
        id: "reel3",
        thumbnailUrl:
          "https://scontent-vie1-1.cdninstagram.com/v/t51.71878-15/503126005_1014448724002869_1177445840005127286_n.jpg",
        views: 514,
        likes: 37,
        code: "C5VpIJ0oKo0",
      },
      {
        id: "reel4",
        thumbnailUrl:
          "https://scontent-vie1-1.cdninstagram.com/v/t51.71878-15/496449444_1677125463171586_5046877668900992105_n.jpg",
        views: 308,
        likes: 21,
        code: "C4TqS9ZrodI",
      },
    ],
  };

  const handlePrevious = () => {
    setCurrentCarouselIndex((prev) =>
      prev === 0 ? profileData.instagramReels.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentCarouselIndex((prev) =>
      prev === profileData.instagramReels.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="min-h-screen pageBackgroundColor">
      {/* Header */}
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
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Profile Image */}
            <div className="flex-shrink-0">
              <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-green-400">
                <Image
                  src={profileData.profileImage || "/placeholder.svg"}
                  alt={profileData.pseudo}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <h1 className="text-3xl font-bold text-white">
                  {profileData.pseudo}
                </h1>
                <span className="bg-green-400 text-slate-900 px-4 py-1 rounded-full text-sm font-semibold">
                  {profileData.disponibiliteCollaboration}
                </span>
              </div>
              <p className="text-slate-400 mb-2">
                @{profileData.instagramUsername}
              </p>
              <p className="text-slate-300 mb-4 whitespace-pre-line">
                {profileData.biography}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <InfluencerProfileStat
                  label="Followers"
                  value={profileData.reseauxSociaux[0]?.nombreAbonnes.toString()}
                />
                <InfluencerProfileStat
                  label="Engagement Rate"
                  value={`${profileData.reseauxSociaux[0]?.tauxEngagement}%`}
                />
                <InfluencerProfileStat
                  label="Avg. Likes"
                  value={profileData.reseauxSociaux[0]?.moyenneLikes.toString()}
                />
              </div>

              {/* Languages & Content */}
              <div className="flex flex-wrap gap-2 mb-4">
                {profileData.langues.map((lang) => (
                  <InfluencerProfileLanguageChip key={lang} label={lang} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Niches Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            Niches & Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {profileData.selectedCategories.map((category, idx) => (
              <Card key={idx} className="bg-slate-800 border-slate-700 p-4">
                <h3 className="text-lg font-semibold text-green-400 mb-2">
                  {category.name}
                </h3>
                <p className="text-slate-400 text-sm">{category.description}</p>
              </Card>
            ))}
          </div>
        </div>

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
              Posts ({profileData.instagramPosts.length})
            </button>
            <button
              onClick={() => setActiveTab("reels")}
              className={`pb-3 px-2 font-semibold transition-colors ${
                activeTab === "reels"
                  ? "text-green-400 border-b-2 border-green-400"
                  : "text-slate-400"
              }`}
            >
              Reels ({profileData.instagramReels.length})
            </button>
          </div>

          {/* Posts Grid */}
          {activeTab === "posts" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {profileData.instagramPosts.map((post) => (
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
              ))}
            </div>
          )}

          {/* Reels Carousel */}
          {activeTab === "reels" && (
            <div className="relative">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {profileData.instagramReels.map((reel) => (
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
                ))}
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
            {profileData.reseauxSociaux.map((network, idx) => (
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
            ))}
          </div>
        </div>

        {/* Content Types */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Content Types</h2>
          <div className="flex flex-wrap gap-3">
            {profileData.typeContenu.map((type) => (
              <span
                key={type}
                className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold"
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
