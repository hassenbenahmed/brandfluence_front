import { APP_DESCRIPTION, APP_NAME } from "@/constant";
import UserTypeCard from "./_components/UserTypeCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-5xl font-bold text-white mb-6">
          Welcome to {APP_NAME}
        </h1>
        <p className="text-xl text-slate-300 mb-12">{APP_DESCRIPTION}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <UserTypeCard
            icon="✨"
            title="For Influencers"
            description="Manage your brand and collaborations"
            loginLink="/influencer/login"
            registerLink="/influencer/register"
            loginClassNameButton="bg-purple-600 hover:bg-purple-700"
            registerClassNameButton="border-purple-500 text-purple-400 hover:bg-purple-500/10"
            borderClassName="hover:border-purple-500"
            avatarClassName="bg-purple-500"
          />

          <UserTypeCard
            icon="🏢"
            title="For Companies"
            description="Find and manage influencer partnerships"
            loginLink="/company/login"
            registerLink="/company/register"
            loginClassNameButton="bg-emerald-600 hover:bg-emerald-700"
            registerClassNameButton="border-emerald-500 text-emerald-400 hover:bg-emerald-500/10"
            borderClassName="hover:border-emerald-500"
            avatarClassName="bg-emerald-500"
          />
        </div>
      </div>
    </main>
  );
}
