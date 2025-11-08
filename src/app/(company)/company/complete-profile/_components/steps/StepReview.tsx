import { CheckCircle2, Languages, MapPin, Users } from "lucide-react";
import { ProfileCompanyFormData } from "../types";
import IconHeader from "@/components/shared/IconHeader";
import ReviewCompanyTypeImages from "./ReviewCompanyTypeImages";
import ReviewCompanyBasicInfo from "./ReviewCompanyBasicInfo";

interface Props {
  formData: ProfileCompanyFormData;
  onComplete: () => void;
}

const COMPLETE_COMPANY_PROFILE = `
mutation CreateCompanyProfile($companyName: String!, $matricule: String, $website: String, $size: String, $description: String, $domainActivity: String, $contactEmail: String, $entrepriseType: String, $langues: [String], $disponibiliteCollaboration: String, $address: AddressInput, $images: [CompanyImageInput]) {
  createCompanyProfile(
    companyName: $companyName
    matricule: $matricule
    website: $website
    size: $size
    description: $description
    domainActivity: $domainActivity
    contactEmail: $contactEmail
    entrepriseType: $entrepriseType
    langues: $langues
    disponibiliteCollaboration: $disponibiliteCollaboration
    address: $address
    images: $images
  ) {
    success
    message
  }
}
`;

const StepReview = (props: Props) => {
  const { formData, onComplete } = props;
  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-6">
        <ReviewCompanyTypeImages formData={formData} />

        {/* Right Column - All Details */}
        {/* Basic Information Card */}
        <ReviewCompanyBasicInfo formData={formData} />

        {/* Company Details Card */}
        <div className="cardCompanyColor">
          <IconHeader title="Company Details" icon={Users} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">
                Company Size
              </p>
              <p className="text-white text-sm font-medium">{formData.size}</p>
            </div>
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">
                Domain
              </p>
              <p className="text-white text-sm font-medium">
                {formData.domainActivity}
              </p>
            </div>
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">
                Collaboration Availability
              </p>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-medium">
                {formData.disponibiliteCollaboration}
              </span>
            </div>
          </div>
        </div>

        {/* Address Card */}
        <div className="cardCompanyColor">
          <IconHeader title="Address" icon={MapPin} />

          <p className="text-slate-300 text-sm leading-relaxed">
            {formData.address}
            <br />
            {formData.city}, {formData.state} {formData.postalCode}
            <br />
            {formData.country}
          </p>
        </div>

        {/* Languages Card */}
        <div className="cardCompanyColor">
          <IconHeader title="Languages" icon={Languages} />

          <div className="flex flex-wrap gap-2">
            {formData.langues.map((lang: string) => (
              <span
                key={lang}
                className="inline-flex items-center px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Confirmation Message */}
      <div className="bg-linear-to-r from-green-500/10 to-green-600/10 border border-green-500/30 rounded-xl p-6">
        <div className="flex gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-white font-medium mb-1">Ready to submit</p>
            <p className="text-slate-400 text-sm">
              All information looks complete. You can edit any section by going
              back, or submit your profile now to get started.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepReview;
