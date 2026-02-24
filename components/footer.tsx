import Link from "next/link"
import { Palette } from "lucide-react"

const footerLinks = {
  Platform: [
    { href: "/gallery", label: "Gallery" },
    { href: "/tour", label: "Virtual Tour" },
    { href: "/signup", label: "Become an Artist" },
  ],
  Company: [
    { href: "#", label: "About Us" },
    { href: "#", label: "Careers" },
    { href: "#", label: "Press" },
  ],
  Support: [
    { href: "#", label: "Help Center" },
    { href: "#", label: "Contact" },
    { href: "#", label: "Privacy Policy" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Palette className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight font-serif text-foreground">
                Artivista
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Discover, explore, and collect extraordinary art from talented
              artists around the world.
            </p>
            <div className="mt-4 flex gap-3">
              {["X", "IG", "FB", "YT"].map((social) => (
                <span
                  key={social}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-medium text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
                >
                  {social}
                </span>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-foreground">{title}</h3>
              <ul className="mt-3 flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-center text-sm text-muted-foreground">
            2025 Artivista. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
