import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export async function getOrgAndUser() {
  const { userId, orgId } = await auth();

  if (!userId || !orgId) {
    return null;
  }

  const org = await db.organization.findUnique({
    where: { clerkOrgId: orgId },
  });

  if (!org) return null;

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) return null;

  return { org, user };
}

export async function getOrCreateOrg() {
  const { userId, orgId } = await auth();
  const clerkUser = await currentUser();

  if (!userId || !orgId || !clerkUser) {
    return null;
  }

  let org = await db.organization.findUnique({
    where: { clerkOrgId: orgId },
  });

  if (!org) {
    org = await db.organization.create({
      data: {
        clerkOrgId: orgId,
        name: "My Agency",
      },
    });
  }

  let user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) {
    user = await db.user.create({
      data: {
        clerkUserId: userId,
        orgId: org.id,
        email: clerkUser.emailAddresses[0]?.emailAddress ?? "",
        name: `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim(),
        role: "admin",
      },
    });
  }

  return { org, user };
}

export async function requireAuth() {
  const result = await getOrgAndUser();
  if (!result) {
    throw new Error("Unauthorized");
  }
  return result;
}
