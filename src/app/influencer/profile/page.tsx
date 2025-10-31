"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit,
  Instagram,
  Youtube,
  Twitter,
  Globe,
} from "lucide-react";

const ProfilePage = () => {
  // Mock data - replace with real data from your API
  const influencer = {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    phone: "+1 234 567 8900",
    location: "Los Angeles, CA",
    joinDate: "January 2024",
    bio: "Fashion & Lifestyle influencer passionate about sustainable living and authentic brand partnerships.",
    avatar: "",
    categories: ["Fashion", "Lifestyle", "Beauty"],
    socialMedia: {
      instagram: "@janedoe",
      youtube: "JaneDoeVlogs",
      twitter: "@janedoe",
      website: "janedoe.com",
    },
    stats: {
      followers: "284K",
      engagementRate: "4.8%",
      avgViews: "125K",
      campaigns: 12,
    },
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">My Profile</h1>
          <p className="text-slate-400 mt-1">
            Manage your profile and public information
          </p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
          <Edit className="w-4 h-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      {/* Profile Overview Card */}
      <Card className="bg-slate-800/50 border-slate-700">
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <Avatar className="w-32 h-32">
              <AvatarImage src={influencer.avatar} />
              <AvatarFallback className="bg-emerald-600 text-white text-3xl">
                {influencer.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {influencer.name}
                </h2>
                <p className="text-slate-400 mt-2">{influencer.bio}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {influencer.categories.map((category) => (
                  <Badge
                    key={category}
                    className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800/50 border-slate-700">
          <div className="p-4">
            <p className="text-slate-400 text-sm">Total Followers</p>
            <p className="text-2xl font-bold text-white mt-1">
              {influencer.stats.followers}
            </p>
          </div>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700">
          <div className="p-4">
            <p className="text-slate-400 text-sm">Engagement Rate</p>
            <p className="text-2xl font-bold text-white mt-1">
              {influencer.stats.engagementRate}
            </p>
          </div>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700">
          <div className="p-4">
            <p className="text-slate-400 text-sm">Avg. Views</p>
            <p className="text-2xl font-bold text-white mt-1">
              {influencer.stats.avgViews}
            </p>
          </div>
        </Card>
        <Card className="bg-slate-800/50 border-slate-700">
          <div className="p-4">
            <p className="text-slate-400 text-sm">Campaigns</p>
            <p className="text-2xl font-bold text-white mt-1">
              {influencer.stats.campaigns}
            </p>
          </div>
        </Card>
      </div>

      {/* Contact Information */}
      <Card className="bg-slate-800/50 border-slate-700">
        <div className="p-6">
          <h3 className="text-xl font-semibold text-white mb-4">
            Contact Information
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg">
              <Mail className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="text-slate-400 text-xs">Email</p>
                <p className="text-white">{influencer.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg">
              <Phone className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="text-slate-400 text-xs">Phone</p>
                <p className="text-white">{influencer.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg">
              <MapPin className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="text-slate-400 text-xs">Location</p>
                <p className="text-white">{influencer.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg">
              <Calendar className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="text-slate-400 text-xs">Member Since</p>
                <p className="text-white">{influencer.joinDate}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Social Media */}
      <Card className="bg-slate-800/50 border-slate-700">
        <div className="p-6">
          <h3 className="text-xl font-semibold text-white mb-4">
            Social Media Accounts
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer">
              <Instagram className="w-5 h-5 text-pink-400" />
              <div>
                <p className="text-slate-400 text-xs">Instagram</p>
                <p className="text-white">{influencer.socialMedia.instagram}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer">
              <Youtube className="w-5 h-5 text-red-400" />
              <div>
                <p className="text-slate-400 text-xs">YouTube</p>
                <p className="text-white">{influencer.socialMedia.youtube}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer">
              <Twitter className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-slate-400 text-xs">Twitter</p>
                <p className="text-white">{influencer.socialMedia.twitter}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer">
              <Globe className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="text-slate-400 text-xs">Website</p>
                <p className="text-white">{influencer.socialMedia.website}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ProfilePage;
