import { graphqlClient } from "@/lib/graphql-client";
import Cookies from "js-cookie";

// Helper function to make requests with updated headers
const makeRequest = async <T>(query: string, variables?: any): Promise<T> => {
  const token = Cookies.get("token");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  
  if (token) {
    headers.Authorization = `JWT ${token}`;
  }
  
  return graphqlClient.request<T>(query, variables, headers);
};

// Types
export interface Category {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  created: string;
  modified: string;
}

export interface CategoryEdge {
  node: Category;
}

export interface CategoryConnection {
  totalCount: number;
  pageInfo: {
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
  edges: CategoryEdge[];
}

export interface AllCategoriesVariables {
  first?: number;
  offset?: number;
  isActive?: boolean;
  nameIstartswith?: string;
  orderBy?: string;
}

export interface CreateCategoryInput {
  name: string;
  description?: string;
  isActive?: boolean;
}

export interface UpdateCategoryInput {
  id: string;
  name?: string;
  description?: string;
  isActive?: boolean;
}

// GraphQL Queries and Mutations
const ALL_CATEGORIES_QUERY = `
  query AllCategories($first: Int, $offset: Int, $is_active: Boolean, $name_Istartswith: String, $order_by: String) {
    allCategories(
      first: $first
      offset: $offset
      isActive: $is_active
      nameIstartswith: $name_Istartswith
      orderBy: $order_by
    ) {
      totalCount
      pageInfo {
        hasNextPage
        hasPreviousPage
      }
      edges {
        node {
          id
          name
          description
          isActive
          created
          modified
        }
      }
    }
  }
`;

const CREATE_CATEGORY_MUTATION = `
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

const UPDATE_CATEGORY_MUTATION = `
  mutation UpdateCategory($input: UpdateCategoryInput!) {
    updateCategory(input: $input) {
      category {
        id
        name
        description
        isActive
        modified
      }
    }
  }
`;

const DELETE_CATEGORY_MUTATION = `
  mutation DeleteCategory($input: DeleteCategoryInput!) {
    deleteCategory(input: $input) {
      success
      message
    }
  }
`;

// Service functions
export const categoryService = {
  // Get all categories
  async getAllCategories(
    variables?: AllCategoriesVariables
  ): Promise<CategoryConnection> {
    try {
      const response = await makeRequest<{
        allCategories: CategoryConnection;
      }>(ALL_CATEGORIES_QUERY, variables);
      return response.allCategories;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw error;
    }
  },

  // Create a new category
  async createCategory(input: CreateCategoryInput): Promise<Category> {
    try {
      const response = await makeRequest<{
        createCategory: { category: Category };
      }>(CREATE_CATEGORY_MUTATION, { input });
      return response.createCategory.category;
    } catch (error) {
      console.error("Error creating category:", error);
      throw error;
    }
  },

  // Update an existing category
  async updateCategory(input: UpdateCategoryInput): Promise<Category> {
    try {
      const response = await makeRequest<{
        updateCategory: { category: Category };
      }>(UPDATE_CATEGORY_MUTATION, { input });
      return response.updateCategory.category;
    } catch (error) {
      console.error("Error updating category:", error);
      throw error;
    }
  },

  // Delete a category
  async deleteCategory(
    id: string
  ): Promise<{ success: boolean; message: string }> {
    try {
      const response = await makeRequest<{
        deleteCategory: { success: boolean; message: string };
      }>(DELETE_CATEGORY_MUTATION, { input: { id } });
      return response.deleteCategory;
    } catch (error) {
      console.error("Error deleting category:", error);
      throw error;
    }
  },
};
