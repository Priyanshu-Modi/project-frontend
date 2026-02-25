"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "./Button";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

export default function Header({ data }) {
  const [open, setOpen] = useState(false);

  if (!data?.header) return null;

  const { logo, navItems, number, cta } = data.header;

  const logoUrl = logo?.image?.url
    ? `${STRAPI_URL}${logo.image.url}`
    : null;

  return (
    <header className="w-full bg-white px-6 py-4">
      <div className="mx-auto flex max-w-[1300px] items-center justify-between">

        {/* Logo */}
        {logoUrl && (
          <Link href={logo?.href || "/"}>
            <Image
              src={logoUrl}
              alt={logo?.image?.alternativeText || "Logo"}
              width={120}
              height={80}
              priority
              unoptimized
            />
          </Link>
        )}

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex space-x-10">
          {navItems?.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="text-black text-[17px] hover:text-[#010A8A]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Right */}
        <div className="hidden lg:flex gap-5 items-center">
          {number && (
            <a href={`tel:${number.href}`} className="font-medium">
              {number.label}
            </a>
          )}

          {cta && (
            <Button href={cta.href}>
              {cta.label}
            </Button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-3xl"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden mt-4 flex flex-col gap-4 px-6">

          {navItems?.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="text-black text-[16px]"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          {number && (
            <a href={`tel:${number.href}`} className="font-medium">
              {number.label}
            </a>
          )}

          {cta && (
            <Button href={cta.href}>
              {cta.label}
            </Button>
          )}
        </div>
      )}
    </header>
  );
}