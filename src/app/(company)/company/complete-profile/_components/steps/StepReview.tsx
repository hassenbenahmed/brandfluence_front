import { ProfileCompanyFormData } from "../types";
import ReviewCompanyTypeImages from "./ReviewCompanyTypeImages";
import ReviewCompanyBasicInfo from "./ReviewCompanyBasicInfo";
import ReviewCompanyDetail from "./ReviewCompanyDetail";
import ReviewCompanyAddress from "./ReviewCompanyAddress";
import ReviewCompanyLanguages from "./ReviewCompanyLanguages";
import ReviewDescription from "./ReviewDescription";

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
        <ReviewCompanyBasicInfo formData={formData} />
        <ReviewCompanyDetail formData={formData} />
        <ReviewCompanyAddress formData={formData} />
        <ReviewCompanyLanguages formData={formData} />
      </div>

      <ReviewDescription />
    </div>
  );
};

export default StepReview;
