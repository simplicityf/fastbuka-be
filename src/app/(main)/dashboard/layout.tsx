'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PropsWithChildren } from "react";

const navItems: { name: string; href: string; }[] = [
  { name: 'Home', href: '/dashboard/home' },
  { name: 'Orders', href: '/dashboard/orders' },
];

export default function DashboardLayout({ children }: PropsWithChildren) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                href={item.href} 
                className={`
                  ${pathname === item.href 
                    ? 'border-[#4CAF50] text-[#4CAF50]' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
                  whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-200
                `}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
        <main>{children}</main>
      </div>
    </div>
  );
}