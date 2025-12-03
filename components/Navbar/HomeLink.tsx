"use client";
import Link from "next/link";
import Logo from "@/components/Logo";

const HomeLink = () => (
  <Link
    href="/"
    className="hover:text-primary transition-colors"
    onClick={(e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }}
    aria-label="Home page"
  >
    <Logo size="sm" />
  </Link>
);

export default HomeLink;
