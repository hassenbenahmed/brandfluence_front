"use client";
import {
  Layout,
  User,
  Briefcase,
  BarChart3,
  MessageSquare,
  Settings,
  Camera,
  Wallet,
} from "lucide-react";
import { SidebarItem } from "./SidebarItem";

const routes = [
  {
    icon: Layout,
    label: "Dashboard",
    href: "/influencer",
  },
  {
    icon: User,
    label: "My Profile",
    href: "/influencer/profile",
  },
  {
    icon: Camera,
    label: "Portfolio",
    href: "/influencer/portfolio",
  },
  {
    icon: Briefcase,
    label: "Campaigns",
    href: "/influencer/campaigns",
  },
  {
    icon: BarChart3,
    label: "Analytics",
    href: "/influencer/analytics",
  },
  {
    icon: MessageSquare,
    label: "Messages",
    href: "/influencer/messages",
  },
  {
    icon: Wallet,
    label: "Earnings",
    href: "/influencer/earnings",
  },
  {
    icon: Settings,
    label: "Settings",
    href: "/influencer/settings",
  },
];

const Navigation = () => {
  return (
    <div className="flex flex-col w-full h-12 py-4">
      {routes.map((route) => (
        <SidebarItem
          key={route.href}
          icon={route.icon}
          label={route.label}
          href={route.href}
        />
      ))}
    </div>
  );
};

export default Navigation;
