import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background border-t-4 border-primary">
      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <h2 className="text-xl font-bold tracking-tight font-mono">
                SECOND<span className="text-primary">HAND</span>
              </h2>
            </Link>
            <p className="text-sm text-background/70 font-mono">
              One man's trash is another man's treasure.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-mono font-bold uppercase tracking-wider text-sm mb-4 text-primary">
              Marketplace
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-sm text-background/70 hover:text-background transition-colors">
                  Browse All Items
                </Link>
              </li>
              <li>
                <Link to="/sell" className="text-sm text-background/70 hover:text-background transition-colors">
                  Sell an Item
                </Link>
              </li>
              <li>
                <Link to="/products?category=Electronics" className="text-sm text-background/70 hover:text-background transition-colors">
                  Electronics
                </Link>
              </li>
              <li>
                <Link to="/products?category=Furniture" className="text-sm text-background/70 hover:text-background transition-colors">
                  Furniture
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-mono font-bold uppercase tracking-wider text-sm mb-4 text-primary">
              Support
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  Safety Tips
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-mono font-bold uppercase tracking-wider text-sm mb-4 text-primary">
              Legal
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-background/50 font-mono">
              © {new Date().getFullYear()} SECONDHAND. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="label-tag bg-foreground border-background/30 text-background text-[10px]">
                COMMUNITY DRIVEN
              </span>
              <span className="label-tag bg-foreground border-background/30 text-background text-[10px]">
                LOCAL FIRST
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
