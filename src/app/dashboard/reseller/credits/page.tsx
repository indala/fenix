// app/dashboard/reseller/credits/page.tsx
import { getUser } from "@/lib/auth/getUser";
import CreditsView from "./CreditsView ";
export default async function Page() {
  const { user, role } = await getUser();

  if (!user || role !== "reseller") {
    return <div className="p-4">Unauthorized</div>;
  }

  return <CreditsView resellerId={user.id} />;
}
