import { gql } from "graphql-request";

// Mutation pour créer une catégorie
export const CREATE_CATEGORY = gql`
  mutation CreateCategory($input: CreateCategoryInput!) {
    createCategory(input: $input) {
      category {
        id
        name
        description
        isActive
        created
        modified
      }
    }
  }
`;

// Mutation pour mettre à jour une catégorie
export const UPDATE_CATEGORY = gql`
  mutation UpdateCategory($id: ID!, $input: UpdateCategoryInput!) {
    updateCategory(id: $id, input: $input) {
      category {
        id
        name
        description
        isActive
        created
        modified
      }
    }
  }
`;

// Mutation pour patch une catégorie (mise à jour partielle)
export const PATCH_CATEGORY = gql`
  mutation PatchCategory($id: ID!, $input: PatchCategoryInput!) {
    patchCategory(id: $id, input: $input) {
      category {
        id
        name
        description
        isActive
        created
        modified
      }
    }
  }
`;

// Mutation pour supprimer une catégorie
export const DELETE_CATEGORY = gql`
  mutation DeleteCategory($id: ID!) {
    deleteCategory(id: $id) {
      found
      deletedId
    }
  }
`;

// Query pour récupérer une catégorie spécifique
export const GET_CATEGORY = gql`
  query GetCategory($id: ID!) {
    category(id: $id) {
      id
      name
      description
      isActive
      created
      modified
    }
  }
`;
