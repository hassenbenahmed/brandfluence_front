import { gql } from "graphql-request";

// Query pour récupérer tous les utilisateurs
export const GET_ALL_USERS = gql`
  query GetAllUsers(
    $emailIcontains: String
    $nameIcontains: String
    $role: String
    $emailVerified: Boolean
    $isActive: Boolean
    $isStaff: Boolean
    $isBanned: Boolean
    $orderBy: String
    $first: Int
    $after: String
  ) {
    allUsers(
      emailIcontains: $emailIcontains
      nameIcontains: $nameIcontains
      role: $role
      emailVerified: $emailVerified
      isActive: $isActive
      isStaff: $isStaff
      isBanned: $isBanned
      orderBy: $orderBy
      first: $first
      after: $after
    ) {
      edges {
        node {
          id
          email
          name
          phoneNumber
          role
          emailVerified
          phoneNumberVerified
          isActive
          isBanned
          isStaff
          createdAt
          updatedAt
          isCompletedProfile
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;

// Query pour récupérer tous les influenceurs
export const GET_ALL_INFLUENCERS = gql`
  query GetAllInfluencers(
    $localisation: String
    $disponibilite: String
    $minFollowers: Int
    $categoryIds: [ID]
  ) {
    allInfluencers(
      localisation: $localisation
      disponibilite: $disponibilite
      minFollowers: $minFollowers
      categoryIds: $categoryIds
    ) {
      id
      pseudo
      instagramUsername
      biography
      localisation
      disponibiliteCollaboration
      createdAt
      updatedAt
      user {
        id
        email
        name
        isActive
        emailVerified
      }
      selectedCategories {
        id
        name
      }
      instagramData
      statistiquesGlobales {
        nombreAbonnes
        nombreAbonnements
        nombrePublications
        tauxEngagement
      }
    }
  }
`;

// Query pour récupérer les statistiques du dashboard
export const GET_DASHBOARD_STATS = gql`
  query GetDashboardStats {
    allUsers {
      edges {
        node {
          id
          role
          isActive
        }
      }
    }
    allInfluencers {
      id
      user {
        emailVerified
      }
    }
    allCategories {
      edges {
        node {
          id
          isActive
        }
      }
    }
  }
`;

// Query pour récupérer un utilisateur spécifique
export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      email
      name
      phoneNumber
      role
      emailVerified
      phoneNumberVerified
      isActive
      isBanned
      isStaff
      isSuperuser
      createdAt
      updatedAt
      isCompletedProfile
      influencerProfile {
        id
        pseudo
        instagramUsername
      }
    }
  }
`;

// Query pour récupérer un influenceur spécifique
export const GET_INFLUENCER = gql`
  query GetInfluencer($id: ID!) {
    influencer(id: $id) {
      id
      pseudo
      instagramUsername
      biography
      siteWeb
      localisation
      disponibiliteCollaboration
      langues
      centresInteret
      typeContenu
      createdAt
      updatedAt
      user {
        id
        email
        name
        phoneNumber
        isActive
        emailVerified
      }
      selectedCategories {
        id
        name
      }
      reseauxSociaux {
        id
        plateforme
        urlProfil
      }
      instagramData
      statistiquesGlobales {
        nombreAbonnes
        nombreAbonnements
        nombrePublications
        tauxEngagement
      }
    }
  }
`;
