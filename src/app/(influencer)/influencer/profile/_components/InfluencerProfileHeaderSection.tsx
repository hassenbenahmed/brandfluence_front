import Image from "next/image";
import InfluencerProfileStat from "./InfluencerProfileStat";
import InfluencerProfileLanguageChip from "./InfluencerProfileLanguageChip";
import { Influencer } from "@/app/types";

interface Props {
  data: Influencer;
}

const InfluencerProfileHeaderSection = (props: Props) => {
  const { data } = props;
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 mb-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="shrink-0">
          <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-green-400">
            <Image
              src={data.profileImage || "/placeholder.svg"}
              alt={data.pseudo}
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-4 mb-4">
            <h1 className="text-3xl font-bold text-white">{data.pseudo}</h1>
            <span className="bg-green-400 text-slate-900 px-4 py-1 rounded-full text-sm font-semibold">
              {data.disponibiliteCollaboration}
            </span>
          </div>
          <p className="text-slate-400 mb-2">@{data.instagramUsername}</p>
          <p className="text-slate-300 mb-4 whitespace-pre-line">
            {data.biography}
          </p>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <InfluencerProfileStat
              label="Followers"
              value={data.reseauxSociaux[0]?.nombreAbonnes.toString()}
            />
            <InfluencerProfileStat
              label="Engagement Rate"
              value={`${data.reseauxSociaux[0]?.tauxEngagement}%`}
            />
            <InfluencerProfileStat
              label="Avg. Likes"
              value={data.reseauxSociaux[0]?.moyenneLikes.toString()}
            />
          </div>

          {/* Languages & Content */}
          <div className="flex flex-wrap gap-2 mb-4">
            {data.langues.map((lang) => (
              <InfluencerProfileLanguageChip key={lang} label={lang} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfluencerProfileHeaderSection;
