"use client";

// import Link from "next/link";
// import { Link } from 'next-view-transitions'
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import NavLink from "./NavLink";
import { LibraryBig, Link } from "lucide-react";
import { MdLogin, MdOutlineSpaceDashboard } from "react-icons/md";
import { BiLogIn } from "react-icons/bi";
import { PiBooksBold, PiUsersThreeFill } from "react-icons/pi";
import { AiOutlineIssuesClose } from "react-icons/ai";
import { RiLogoutBoxFill } from "react-icons/ri";
import { ImProfile } from "react-icons/im";
import { IoBookSharp } from "react-icons/io5";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logout Successfull");
      router.push("/login");
    } catch (err) {
      console.error("Logout failed");
    }
  };

  return (
    <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      {/* <Link href="/" className="text-lg font-semibold">
        Library System
      </Link> */}

      {/* <NavLink href="/">Library System</NavLink> */}

      {/* Logo Section */}
          <NavLink href="/" >
            <LibraryBig className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              Lib<span className="text-blue-600">Manage</span>
            </span>
          </NavLink>

      <div className="flex items-center gap-4">
        {!user && (
          <>
            {/* <Link href="/login" className="hover:text-gray-600">
              Login
            </Link> */}

            <NavLink href="/login"><MdLogin/>Login</NavLink>

            {/* <Link
              href="/register"
              className="bg-black text-white px-4 py-1.5 rounded-lg"
            >
              Register
            </Link> */}

            <NavLink href="/register"><BiLogIn />Register</NavLink>
          </>
        )}

        {user && (
          <>
            <span className="text-sm text-gray-600">Hi, {user.email}</span>

            {user.role === "admin" && (
              <>
                {/* <Link href="/admin/dashboard">Dashboard</Link>
                <Link href="/admin/books">Books</Link>
                <Link href="/admin/users">Users</Link>
                <Link href="/admin/issues">Issues</Link> */}

                <NavLink href="/admin/dashboard"><MdOutlineSpaceDashboard />Dashboard</NavLink>
                <NavLink href="/admin/books"><PiBooksBold />Books</NavLink>
                <NavLink href="/admin/users"><PiUsersThreeFill />Users</NavLink>
                <NavLink href="/admin/issues"><AiOutlineIssuesClose />Issues</NavLink>
              </>
            )}

            {user.role === "student" && (
              <>
                {/* <Link href="/user/dashboard">Dashboard</Link>
                <Link href="/book">Books</Link>
                <Link href="/profile">Profile</Link>
                <Link href="/my-books">My Books</Link> */}

                <NavLink href="/user/dashboard"><MdOutlineSpaceDashboard />Dashboard</NavLink>
                <NavLink href="/book"><PiBooksBold />Books</NavLink>
                <NavLink href="/profile"><ImProfile />Profile</NavLink>
                <NavLink href="/my-books"><IoBookSharp />My Books</NavLink>
              </>
            )}

            <button
              onClick={handleLogout}
              className="bg-red-800 text-white px-3 py-1.5 rounded-lg"
            >
             <RiLogoutBoxFill /> Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
