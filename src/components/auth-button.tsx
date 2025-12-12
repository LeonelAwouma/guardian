"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { User } from "lucide-react";
import { useTranslation } from "@/contexts/language-context";

export function AuthButton() {
  const { t } = useTranslation();
  // This is a placeholder. In a real app, you'd check authentication state.
  const isAuthenticated = false;

  if (isAuthenticated) {
    // Dropdown for authenticated user can be added here
  }

  return (
    <Button asChild>
      <Link href="/login">
        <User className="mr-2 h-4 w-4" />
        {t('authButton.loginSignUp')}
      </Link>
    </Button>
  );
}
