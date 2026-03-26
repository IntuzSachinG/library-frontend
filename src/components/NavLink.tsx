"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { ReactNode } from "react";

interface NavLinkProps {
  href: string;
  children: ReactNode;
}

const NavLink = ({ href, children }: NavLinkProps) => {
  const currentPath = usePathname();
  const isActive = currentPath === href;

  const linkClasses = `
    px-4 py-2 rounded-md transition-colors
    ${
      isActive
        ? "bg-blue-600 text-white shadow-md"
        : "text-gray-600 hover:bg-gray-200"
    }
  `;

  return (
    <Link href={href} className={linkClasses}>
      {children}
    </Link>
  );
};

export default NavLink;
