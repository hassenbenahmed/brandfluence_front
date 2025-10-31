import CustomFormField, {
  FormFieldType,
} from "@/components/shared/CustomFormField";
import Cookies from "js-cookie";
import SubmitButton from "@/components/shared/SubmitButton";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { LoginFormSchema } from "./schema";
import { useState } from "react";
import { useSessionStore } from "@/stores/use-session-store";
import { useMutation } from "@tanstack/react-query";
import { graphqlClient, handleGraphQLError } from "@/lib/graphql-client";
import { NODE_ENV } from "@/config";
import ErrorTriangle from "@/components/shared/ErrorTriangle";
import { toast } from "sonner";

const LOGIN_MUTATION = `
    mutation Login($email: String!, $password: String!) {
        tokenAuth(email: $email, password: $password) {
            payload
            refreshExpiresIn
            token
            user {
                email
                emailVerified
                isBanned
                isVerifyByAdmin
                isStaff
                name
                role
            }
        }
    }
`;

interface LoginMutationResult {
  tokenAuth: {
    token: string;
    payload: {
      email: string;
      exp: number;
      origIat: number;
    };
    refreshExpiresIn: number;
    user: {
      email: string;
      emailVerified: boolean;
      isBanned: boolean;
      isVerifyByAdmin: boolean;
      isStaff: boolean;
      name: string;
      role: string;
    };
  };
}

const LoginFormBody = () => {
  const [error, setError] = useState<string | null>(null);
  const { setLoggedIn, setCurrentUser } = useSessionStore();
  const form = useForm<z.infer<typeof LoginFormSchema>>({
    mode: "all",
    resolver: zodResolver(LoginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const mutation = useMutation<
    LoginMutationResult,
    Error,
    z.infer<typeof LoginFormSchema>
  >({
    mutationFn: async (data) => {
      return await graphqlClient.request<LoginMutationResult>(
        LOGIN_MUTATION,
        data
      );
    },
    onSuccess: (data) => {
      const { email, exp } = data.tokenAuth.payload;
      const user = data.tokenAuth.user;

      setLoggedIn(true);
      setCurrentUser({
        email,
        exp,
        role: user.role,
        isStaff: user.isStaff,
      });

      // Store token
      Cookies.set("token", data.tokenAuth.token, {
        expires: new Date(exp * 1000),
        path: "/",
        secure: NODE_ENV === "production",
        sameSite: "Strict",
      });

      // Store user role and staff status for middleware
      Cookies.set("userRole", user.role, {
        expires: new Date(exp * 1000),
        path: "/",
        secure: NODE_ENV === "production",
        sameSite: "Strict",
      });

      Cookies.set("isStaff", user.isStaff.toString(), {
        expires: new Date(exp * 1000),
        path: "/",
        secure: NODE_ENV === "production",
        sameSite: "Strict",
      });

      toast.success("Successfully logged in!");

      // Redirection basée sur le rôle (handled by middleware)
      // Check if there's a redirect parameter
      const urlParams = new URLSearchParams(window.location.search);
      const redirectTo = urlParams.get("redirect");

      if (redirectTo) {
        window.location.href = redirectTo;
      } else if (user.isStaff) {
        // Si c'est un admin, rediriger vers la page des catégories
        window.location.href = "/admin/category";
      } else if (user.role === "influencer") {
        window.location.href = "/influencer";
      } else if (user.role === "company") {
        window.location.href = "/company";
      } else {
        // Sinon, rediriger vers la page d'accueil
        window.location.href = "/";
      }
    },
    onError: (error) => {
      setError(handleGraphQLError(error).message);
      setLoggedIn(false);
      setCurrentUser(null);
    },
  });

  function onSubmit(values: z.infer<typeof LoginFormSchema>) {
    setError(null);
    mutation.mutate(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <CustomFormField
          name="email"
          control={form.control}
          fieldType={FormFieldType.INPUT}
          label="Email"
          placeholder="company@example.com"
        />

        <CustomFormField
          name="password"
          control={form.control}
          fieldType={FormFieldType.PASSWORD}
          label="Password"
          placeholder="••••••••"
        />

        {error && <ErrorTriangle message={error} />}

        <SubmitButton
          isLoading={mutation.isPending}
          loadingText="Signing in..."
        >
          Sign In
        </SubmitButton>
      </form>
    </Form>
  );
};

export default LoginFormBody;
