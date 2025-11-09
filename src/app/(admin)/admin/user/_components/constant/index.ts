import { User } from "@/app/types";

export const QUERY = `
query AllUsers($first: Int, $offset: Int, $role: String, $nameIcontains: String, $emailIcontains: String, $isActive: Boolean, $isBanned: Boolean, $orderBy: String) {
  allUsers(
    role: $role
    orderBy: $orderBy
    offset: $offset
    nameIcontains: $nameIcontains
    isBanned: $isBanned
    isActive: $isActive
    first: $first
    emailIcontains: $emailIcontains
  ) {
    edges {
      node {
        id
        email
        name
        phoneNumber
        phoneNumberVerified
        emailVerified
        verifiedAt
        role
        isVerifyByAdmin
        isCompletedProfile
        createdAt
        updatedAt
      }
    }
    pageInfo {
      hasNextPage
      hasPreviousPage
    }
    totalCount
  }
}
`;

export type DataType = {
  allUsers: {
    edges: Array<{
      node: User;
    }>;
    pageInfo: {
      hasPreviousPage: boolean;
      hasNextPage: boolean;
    };
    totalCount: number;
  };
};
