import CustomFormField, {
  FormFieldType,
} from "@/components/shared/CustomFormField";
import SubmitButton from "@/components/shared/SubmitButton";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { RegisterFormSchema } from "./schema";
import { useState } from "react";
import { useSessionStore } from "@/stores/use-session-store";
import { useMutation } from "@tanstack/react-query";
import { graphqlClient, handleGraphQLError } from "@/lib/graphql-client";
import ErrorTriangle from "@/components/shared/ErrorTriangle";
import { toast } from "sonner";
import { RoleEnum } from "@/app/enums";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQueryState } from "nuqs";

const REGISTER_MUTATION = `
  mutation RegisterUser($email: String!, $name: String!, $password: String!, $phoneNumber: String!, $role: UserRoleEnum!) {
    registerUser(
      email: $email
      name: $name
      password: $password
      phoneNumber: $phoneNumber
      role: $role
    ) {
      success
      message
    }
  }
`;

interface RegisterMutationResult {
  registerUser: {
    success: boolean;
    message: string;
  };
}

const RegisterFormBody = () => {
  const [role, setRole] = useQueryState("role");

  const [error, setError] = useState<string | null>(null);
  const { setLoggedIn, setCurrentUser } = useSessionStore();
  const form = useForm<z.infer<typeof RegisterFormSchema>>({
    mode: "all",
    resolver: zodResolver(RegisterFormSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      name: "",
      phoneNumber: "",
      role: RoleEnum.INFLUENCER,
    },
  });

  const mutation = useMutation<
    RegisterMutationResult,
    Error,
    z.infer<typeof RegisterFormSchema>
  >({
    mutationFn: async (data) => {
      return await graphqlClient.request<RegisterMutationResult>(
        REGISTER_MUTATION,
        data
      );
    },
    onSuccess: (data) => {
      setLoggedIn(true);
      toast.success("Successfully registered! Please log in.");
      // window.location.href = "/login";
    },
    onError: (error) => {
      setError(handleGraphQLError(error).message);
      setLoggedIn(false);
      setCurrentUser(null);
    },
  });

  function onSubmit(values: z.infer<typeof RegisterFormSchema>) {
    setError(null);
    console.log("Submitting registration form with values:", values);
    mutation.mutate(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <Tabs
          defaultValue={role?.toLowerCase() || "influencer"}
          onValueChange={(value) => {
            const roleValue =
              value === "influencer" ? RoleEnum.INFLUENCER : RoleEnum.COMPANY;
            setRole(roleValue.toLowerCase());
            form.setValue("role", roleValue);
          }}
        >
          <TabsList>
            <TabsTrigger value="influencer">Influencer</TabsTrigger>
            <TabsTrigger value="company">Company</TabsTrigger>
          </TabsList>
        </Tabs>

        <CustomFormField
          name="name"
          control={form.control}
          fieldType={FormFieldType.INPUT}
          label="Full Name"
          placeholder="John Doe"
        />
        <CustomFormField
          name="email"
          control={form.control}
          fieldType={FormFieldType.INPUT}
          label="Email"
          placeholder="company@example.com"
        />
        <CustomFormField
          name="phoneNumber"
          control={form.control}
          fieldType={FormFieldType.PHONE_INPUT}
          label="Phone Number"
          placeholder="+1 234 567 8900"
        />
        <CustomFormField
          name="password"
          control={form.control}
          fieldType={FormFieldType.PASSWORD}
          label="Password"
          placeholder="••••••••"
        />

        <CustomFormField
          name="confirmPassword"
          control={form.control}
          fieldType={FormFieldType.PASSWORD}
          label="Confirm Password"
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

export default RegisterFormBody;
