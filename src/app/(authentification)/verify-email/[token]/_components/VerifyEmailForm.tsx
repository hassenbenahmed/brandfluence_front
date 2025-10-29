import SubmitButton from "@/components/shared/SubmitButton";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { VerifyEmailSchema } from "./schema";

interface Props {
  token: string;
  resendTimer: number;
  formatTime: (seconds: number) => string;
}

const VerifyEmailForm = ({ formatTime, resendTimer }: Props) => {
  const form = useForm<z.infer<typeof VerifyEmailSchema>>({
    resolver: zodResolver(VerifyEmailSchema),
    defaultValues: {
      pin: "",
    },
  });

  function onSubmit(data: z.infer<typeof VerifyEmailSchema>) {
    toast("You submitted the following values", {
      description: (
        <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
          <code className="text-white">{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    });
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-6">
        <FormField
          control={form.control}
          name="pin"
          render={({ field }) => (
            <FormItem className="flex flex-col items-center">
              <FormLabel className="block text-sm font-medium text-white mb-2">
                One-Time Password
              </FormLabel>
              <FormControl>
                <InputOTP maxLength={6} {...field}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </FormControl>
              <FormDescription className="text-slate-400 text-sm mt-2 text-center">
                Please enter the one-time password sent to your email.
              </FormDescription>
              {resendTimer > 0 && (
                <p className="text-slate-500 text-sm mt-2">
                  Code expires in{" "}
                  <span className="text-white font-medium">
                    {formatTime(resendTimer)}
                  </span>
                </p>
              )}
              <FormMessage />
            </FormItem>
          )}
        />
        <SubmitButton isLoading={false}>Submit</SubmitButton>
      </form>
    </Form>
  );
};

export default VerifyEmailForm;
