"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter, usePathname } from "next/navigation";
import { toast } from "react-toastify";
import NavLink from "./NavLink";

import { LibraryBig } from "lucide-react";
import { MdLogin, MdOutlineSpaceDashboard } from "react-icons/md";
import { BiLogIn } from "react-icons/bi";
import { PiBooksBold, PiUsersThreeFill } from "react-icons/pi";
import { AiOutlineIssuesClose } from "react-icons/ai";
import { RiLogoutBoxFill } from "react-icons/ri";
import { ImProfile } from "react-icons/im";
import { IoBookSharp } from "react-icons/io5";
import { HiMenu, HiX } from "react-icons/hi";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged Out");
      router.push("/login");
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b px-4 md:px-6 py-3 shadow-sm">
      <div className="flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <LibraryBig className="h-7 w-7 text-indigo-600" />
          <span className="text-lg font-bold text-gray-800">
            Lib<span className="text-indigo-600">Manage</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-3">
          {!user && (
            <>
              <NavLink href="/login">
                <MdLogin /> Login
              </NavLink>
              <NavLink href="/register">
                <BiLogIn /> Register
              </NavLink>
            </>
          )}

          {user && (
            <>
              <span className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                {user.email}
              </span>

              {user.role === "admin" && (
                <>
                  <NavLink href="/admin/dashboard">
                    <MdOutlineSpaceDashboard /> Dashboard
                  </NavLink>
                  <NavLink href="/profile">
                    <ImProfile /> Profile
                  </NavLink>
                  <NavLink href="/admin/books">
                    <PiBooksBold /> Books
                  </NavLink>
                  <NavLink href="/admin/users">
                    <PiUsersThreeFill /> Users
                  </NavLink>
                  <NavLink href="/admin/issues">
                    <AiOutlineIssuesClose /> Issues
                  </NavLink>
                </>
              )}

              {user.role === "student" && (
                <>
                  <NavLink href="/user/dashboard">
                    <MdOutlineSpaceDashboard /> Dashboard
                  </NavLink>
                  <NavLink href="/book">
                    <PiBooksBold /> Books
                  </NavLink>
                  <NavLink href="/profile">
                    <ImProfile /> Profile
                  </NavLink>
                  <NavLink href="/my-books">
                    <IoBookSharp /> My Books
                  </NavLink>
                </>
              )}

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm transition"
              >
                <RiLogoutBoxFill /> Logout
              </button>
            </>
          )}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-2xl text-gray-700"
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden mt-4 flex flex-col gap-3 border-t pt-4 animate-fadeIn">
          {!user && (
            <>
              <NavLink href="/login" onClick={() => setIsOpen(false)}>
                <MdLogin /> Login
              </NavLink>
              <NavLink href="/register" onClick={() => setIsOpen(false)}>
                <BiLogIn /> Register
              </NavLink>
            </>
          )}

          {user && (
            <>
              <span className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                {user.email}
              </span>

              {user.role === "admin" && (
                <>
                  <NavLink
                    href="/admin/dashboard"
                    onClick={() => setIsOpen(false)}
                  >
                    <MdOutlineSpaceDashboard /> Dashboard
                  </NavLink>

                  <NavLink href="/profile" onClick={() => setIsOpen(false)}>
                    <ImProfile /> Profile
                  </NavLink>
                  <NavLink href="/admin/books" onClick={() => setIsOpen(false)}>
                    <PiBooksBold /> Books
                  </NavLink>
                  <NavLink href="/admin/users" onClick={() => setIsOpen(false)}>
                    <PiUsersThreeFill /> Users
                  </NavLink>
                  <NavLink
                    href="/admin/issues"
                    onClick={() => setIsOpen(false)}
                  >
                    <AiOutlineIssuesClose /> Issues
                  </NavLink>
                </>
              )}

              {user.role === "student" && (
                <>
                  <NavLink
                    href="/user/dashboard"
                    onClick={() => setIsOpen(false)}
                  >
                    <MdOutlineSpaceDashboard /> Dashboard
                  </NavLink>
                  <NavLink href="/book" onClick={() => setIsOpen(false)}>
                    <PiBooksBold /> Books
                  </NavLink>
                  <NavLink href="/profile" onClick={() => setIsOpen(false)}>
                    <ImProfile /> Profile
                  </NavLink>
                  <NavLink href="/my-books" onClick={() => setIsOpen(false)}>
                    <IoBookSharp /> My Books
                  </NavLink>
                </>
              )}

              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className="flex items-center gap-2 bg-red-500 text-white px-3 py-2 rounded-lg text-sm"
              >
                <RiLogoutBoxFill /> Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
