import Link from 'next/link';
import { Logo } from '@/components/icons';

export function Footer() {
  return (
    <footer className="border-t bg-background/80">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between md:flex-row">
          <div className="mb-6 flex items-center md:mb-0">
            <Logo className="h-8 w-8 text-primary" />
            <span className="ml-3 text-xl font-bold">CyberShield Guardian</span>
          </div>
          <div className="flex gap-4">
            {/* Social Icons can be added here */}
          </div>
          <div className="text-center text-sm text-muted-foreground mt-4 md:mt-0">
            © {new Date().getFullYear()} CyberShield Guardian. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
