import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const requestedUserId = req.nextUrl.searchParams.get("userId");
  const isAdmin = session.user.role === "ADMIN";

  if (requestedUserId && requestedUserId !== session.user.id && !isAdmin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const userId = requestedUserId ?? session.user.id;

  const result = await prisma.project.findMany({
    where: {
      ownerId: userId,
    },
    select: {
      id: true,
      name: true,
      description: true,
      status: true,
      image: true,
      startDate: true,
      endDate: true,
      leaderId: true,
      ownerId: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!result || result.length === 0) {
    return NextResponse.json({ error: "No projects found" }, { status: 404 });
  }

  return NextResponse.json(result, { status: 200 });
}
