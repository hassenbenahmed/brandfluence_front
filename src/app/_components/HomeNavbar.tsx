"use client";
import SecondButton from "@/components/shared/SecondButton";
import SubmitButton from "@/components/shared/SubmitButton";
import { APP_NAME } from "@/constant";
import { useRouter } from "next/navigation";

const HomeNavbar = () => {
  const router = useRouter();
  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-green-400">{APP_NAME}</div>
        <div className="flex gap-4">
          <SecondButton
            label="Sign In"
            className="h-9"
            onClick={() => router.push("/login")}
          />
          <SubmitButton>Get Started</SubmitButton>
        </div>
      </div>
    </nav>
  );
};

export default HomeNavbar;
