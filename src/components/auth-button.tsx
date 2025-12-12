"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { User } from "lucide-react";

export function AuthButton() {
  // This is a placeholder. In a real app, you'd check authentication state.
  const isAuthenticated = false;

  if (isAuthenticated) {
    // Dropdown for authenticated user can be added here
  }

  return (
    <Button asChild>
      <Link href="/login">
        <User className="mr-2 h-4 w-4" />
        Login / Sign Up
      </Link>
    </Button>
  );
}
