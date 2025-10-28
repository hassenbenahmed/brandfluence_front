import CustomFormField, {
  FormFieldType,
} from "@/components/shared/CustomFormField";
import SubmitButton from "@/components/shared/SubmitButton";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { LoginFormSchema } from "./schema";

const LoginFormBody = () => {
  const form = useForm<z.infer<typeof LoginFormSchema>>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof LoginFormSchema>) {
    console.log(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div>
          <CustomFormField
            name="email"
            control={form.control}
            fieldType={FormFieldType.INPUT}
            label="Email"
            placeholder="company@example.com"
          />
        </div>

        <div>
          <CustomFormField
            name="password"
            control={form.control}
            fieldType={FormFieldType.INPUT}
            label="Password"
            placeholder="••••••••"
          />
        </div>
        <SubmitButton isLoading={false} loadingText="Signing in...">
          Sign In
        </SubmitButton>
      </form>
    </Form>
  );
};

export default LoginFormBody;
