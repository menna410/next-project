"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export function SignOutButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="topnav-signout inline-flex min-h-10 items-center gap-2 rounded-lg border border-transparent px-3 text-sm font-medium"
      onClick={() => signOut({ callbackUrl: "/" })}
    >
      <LogOut className="h-4 w-4" aria-hidden />
      {label}
    </button>
  );
}
