/* eslint-disable @typescript-eslint/no-unsafe-return */
// ~/app/action/user-server.ts
"use server"
import { auth } from "~/lib/auth";
import { headers } from "next/headers";
import { db } from "~/server/db";
import { type User } from "@prisma/client";

export type UserType = User;

export async function getServerUser(): Promise<UserType | null> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) return null;

  const user = await db.user.findUnique({
    where: {
      id: session.user?.id,
    },
  });

  return user;
}

export async function getUserCredits(): Promise<number> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user?.id) return 0;

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { credits: true },
  });

  return user?.credits ?? 0;
}