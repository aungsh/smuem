"use client";

import { Card } from "@/components/ui/card";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Linkedin, Instagram } from "lucide-react";
import { Button } from "../ui/button";

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="absolute top-0 left-0 right-0 z-40 p-4 flex justify-between">
        <div className="transition-all duration-300 max-w-xl flex px-8 py-6 rounded-4xl">
          <div className="flex w-full gap-4">
            <nav className="flex gap-6 items-center">Emerging Markets Logo</nav>
          </div>
        </div>

        <div className="px-8 py-6">
          <div className="flex w-full gap-4 items-center">
            <Linkedin />
            <Instagram />
            <Button>Contact Us</Button>
          </div>
        </div>
      </div>
      <div className="fixed top-0 left-0 right-0 z-50 p-4 flex justify-center">
        <Card
          className={`transition-all duration-300 w-full max-w-xl flex items-center px-8 py-6 ${
            isScrolled
              ? "backdrop-blur-md bg-white/20 border-white/30 shadow-lg"
              : "bg-transparent border-transparent shadow-none"
          } rounded-4xl`}
        >
          <div className="flex w-full items-center justify-center gap-4">
            <nav className="flex gap-6 items-center">
              <Link href="/" className="hover:underline text-xl font-bold">
                Home
              </Link>
              <Link href="/about" className="hover:underline text-xl font-bold">
                About
              </Link>
              <Link
                href="/publications"
                className="hover:underline text-xl font-bold"
              >
                Publications
              </Link>
              <Link
                href="/events"
                className="hover:underline text-xl font-bold"
              >
                Events
              </Link>
            </nav>
          </div>
        </Card>
      </div>
    </>
  );
}
