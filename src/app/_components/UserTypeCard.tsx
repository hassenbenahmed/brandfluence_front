import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface Props {
  icon: String;
  title: String;
  description: String;
  loginLink: String;
  registerLink: String;
  loginClassNameButton: String;
  registerClassNameButton: String;
  borderClassName: String;
  avatarClassName: String;
}

const UserTypeCard = (props: Props) => {
  return (
    <div
      className={cn(
        "bg-slate-800 rounded-lg p-8 border border-slate-700 transition-colors",
        props.borderClassName
      )}
    >
      <div className="mb-6">
        <div
          className={cn(
            "size-16 rounded-full flex items-center justify-center mx-auto mb-4",
            props.avatarClassName
          )}
        >
          <span className="text-2xl">{props.icon}</span>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">{props.title}</h2>
        <p className="text-slate-400">{props.description}</p>
      </div>
      <div className="space-y-3">
        <Link href={`${props.loginLink}`} className="block">
          <Button className={cn("w-full", props.loginClassNameButton)}>
            Sign In
          </Button>
        </Link>
        <Link href={`${props.registerLink}`} className="block">
          <Button
            variant="outline"
            className={cn(
              "w-full bg-transparent",
              props.registerClassNameButton
            )}
          >
            Create Account
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default UserTypeCard;
