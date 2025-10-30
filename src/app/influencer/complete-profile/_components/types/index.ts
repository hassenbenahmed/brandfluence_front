export type ProfileFormData = {
  // Step 1
  instagramUsername: string;
  pseudo: string;
  instagramData: any;

  // Step 2
  biography: string;
  localisation: string;
  siteWeb: string;
  disponibiliteCollaboration: string;

  // Step 3
  langues: string[];
  typeContenu: string[];

  // Step 4
  reseauxSociaux: Array<{
    plateforme: string;
    urlProfil: string;
    nombreAbonnes: string;
    tauxEngagement: string;
    moyenneVues: string;
    moyenneLikes: string;
    moyenneCommentaires: string;
    frequencePublication: string;
  }>;

  // Step 5
  selectedCategories: string[];
  centresInteret: string[];

  // Step 6
  offresCollaboration: Array<{
    typeCollaboration: string;
    tarifMinimum: string;
    tarifMaximum: string;
    conditions: string;
  }>;

  // Step 7
  portfolioMedia: Array<{
    imageUrl: string;
    title: string;
    description: string;
    dateCreation: string;
  }>;
  collaborations: Array<{
    nomMarque: string;
    campagne: string;
    periode: string;
    resultats: string;
    lienPublication: string;
  }>;
};
