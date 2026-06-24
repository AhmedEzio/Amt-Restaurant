import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="font-serif text-2xl font-bold tracking-wider text-primary">
              AMT RESTAURANT
            </Link>
            <p className="mt-4 text-muted-foreground max-w-sm">
              Experience the pinnacle of fine dining. Where culinary art meets timeless elegance.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground tracking-[0.15em] uppercase mb-4">
              Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-muted-foreground hover:text-primary transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground tracking-[0.15em] uppercase mb-4">
              Follow Us
            </h3>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <span>IG</span>
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <span>FB</span>
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <span>TW</span>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Amt Restaurant. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
