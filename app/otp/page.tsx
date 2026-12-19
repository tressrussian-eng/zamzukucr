import { AuthShell } from "@/components/auth-shell"
import { OtpForm } from "@/components/otp-form"

export default async function OtpPage({
  searchParams,
}: {
  searchParams: Promise<{ phone?: string }>
}) {
  const { phone } = await searchParams

  return (
    <AuthShell
      title="Verify your number"
      description="Paste the full message sent to your phone to continue."
    >
      <OtpForm
        phone={phone ?? ""}
        length={4}
        redirectTo={`/loan?phone=${phone ?? ""}`}
        backTo="/"
      />
    </AuthShell>
  )
}
