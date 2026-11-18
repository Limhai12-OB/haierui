import { OtpInput } from "@/registry/ui/otp-input";

export default function OtpInputDemo() {
  return (
    <div className="text-center">
      <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">Enter the 6-digit code we sent you</p>
      <OtpInput />
    </div>
  );
}
