import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth/options";
import { connectDB } from "@/lib/db/mongoose";
import { User } from "@/models/User";

export const dynamic = "force-dynamic";

export async function POST() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await connectDB();
  await User.updateOne(
    { _id: session.user.id },
    { $set: { pushNotificationsEnabled: true } },
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await connectDB();
  await User.updateOne(
    { _id: session.user.id },
    { $set: { pushNotificationsEnabled: false } },
  );
  return NextResponse.json({ ok: true });
}
