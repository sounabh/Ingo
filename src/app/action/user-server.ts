/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
"use server";

import { auth } from "~/lib/auth";
import { headers } from "next/headers";
import { db } from "~/server/db";
import { type User } from "@prisma/client";

export type UserType = User;

/* ======================== Get Server User ======================== */
export async function getServerUser(): Promise<UserType | null> {
  try {
    // Get current session
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.id) return null;

    // Get user from database
    const user = await db.user.findUnique({
      where: {
        id: session.user.id,
      },
    });

    return user;
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
}

/* ======================== Get User Credits ======================== */
export async function getUserCredits(): Promise<number> {
  try {
    // Get current session
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.id) return 0;

    // Fetch only credits field for better performance
    const user = await db.user.findUnique({
      where: { id: session.user.id },
      select: { credits: true },
    });

    return user?.credits ?? 0;
  } catch (error) {
    console.error("Error fetching credits:", error);
    return 0;
  }
}