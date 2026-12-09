import Image from "next/image"
import Link from "next/link"
import type { ComponentProps, ComponentType } from "react"
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react"

/* ------------------------------ Site settings ------------------------------ */


const SITE_NAME = "Renthobe"

const CONTACT = {
  email: "support@renthobe.com",
  phone: "+880 1XXX-XXXXXX",
  address: "Dhaka, Bangladesh",
}

/* ---------------------------------- Icons ---------------------------------- */

type IconProps = ComponentProps<"svg">

function FacebookIcon({ className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function InstagramIcon({ className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function LinkedinIcon({ className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function XIcon({ className, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      {...props}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

/* ---------------------------------- Data ----------------------------------- */

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "All Equipment", href: "/all-equipments" },
  { label: "How it works", href: "/works" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
]


const categories = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
  "Event Equipment",
]

const socialLinks: {
  label: string
  href: string
  icon: ComponentType<ComponentProps<"svg">>
}[] = [
  { label: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
  { label: "X", href: "https://x.com", icon: XIcon },
  { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
  { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedinIcon },
]

const linkClass =
  "text-sm text-neutral-400 transition-colors hover:text-white"

const headingClass =
  "text-sm font-semibold tracking-wider text-white uppercase"

/* -------------------------------- Component -------------------------------- */

export function Footer() {
  return (
    <footer data-slot="footer" className="bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
    

        {/* Main columns */}
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label={`${SITE_NAME} home`}
              className="inline-block"
            >
              <Image
                src="/logo.png"
                alt={SITE_NAME}
                width={120}
                height={32}
                className="h-8 w-auto"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-400">
              A trusted marketplace that connects equipment owners with
              customers. Browse, book and rent equipment for the time you need
              it, with secure online payments.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-neutral-300 transition-colors hover:border-secondary hover:bg-secondary hover:text-secondary-foreground"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links" className="lg:col-span-3">
            <h3 className={headingClass}>Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <nav aria-label="Categories" className="lg:col-span-4">
            <h3 className={headingClass}>Categories</h3>
            <ul className="mt-5 space-y-3">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/all-equipments?category=${encodeURIComponent(category)}`}
                    className={linkClass}
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Contact strip */}
        <div className="grid gap-4 border-t border-white/10 py-8 sm:grid-cols-3">
          <Link
            href={`mailto:${CONTACT.email}`}
            className="flex items-center gap-3 text-sm text-neutral-300 transition-colors hover:text-white"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary/20 text-secondary">
              <Mail className="size-5" />
            </span>
            <span className="min-w-0 break-all">{CONTACT.email}</span>
          </Link>

          <Link
            href={`tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`}
            className="flex items-center gap-3 text-sm text-neutral-300 transition-colors hover:text-white"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary/20 text-secondary">
              <Phone className="size-5" />
            </span>
            <span>{CONTACT.phone}</span>
          </Link>

          <div className="flex items-center gap-3 text-sm text-neutral-300">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary/20 text-secondary">
              <MapPin className="size-5" />
            </span>
            <span>{CONTACT.address}</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex  flex-col  gap-3 border-t border-white/10 py-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>

          <p className="inline-flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-secondary" />
            Secure payments powered by Stripe
          </p>
        </div>
      </div>
    </footer>
  )
}