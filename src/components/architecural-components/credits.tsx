/* eslint-disable @typescript-eslint/no-unsafe-assignment */
// app/credits/page.tsx
import { getServerUser } from "~/app/action/user-server";
import CreditsClient from "./CreditsClient";

export default async function CreditsPage() {
  const user = await getServerUser();

  return <CreditsClient credits={user?.credits ?? 0} />
}



