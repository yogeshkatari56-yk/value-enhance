import React from "react";
import { Link, useLocation } from "wouter";
import { Home, Building2, LayoutDashboard, Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/authContext";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/guided", label: "Guided Evaluation", icon: Building2 },
    { href: "/diy-guide", label: "DIY Guides", icon: Home },
    { href: "/properties", label: "Find Homes", icon: Home },
    { href: "/admin", label: "Admin", icon: LayoutDashboard },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <Building2 className="text-primary-foreground w-5 h-5" />
            </div>
            <span className="font-serif font-bold text-xl tracking-tight text-primary">PropValue</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <span className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer ${
                  location === item.href ? "text-primary" : "text-muted-foreground"
                }`}>
                  {item.label}
                </span>
              </Link>
            ))}
            {user ? (
              <>
                <Link href="/guided">
                  <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                    Start Evaluation
                  </Button>
                </Link>
                <div className="flex items-center gap-4 pl-6 border-l">
                  <span className="text-sm font-medium text-muted-foreground">{user.name}</span>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={logout}
                    className="text-muted-foreground hover:text-primary"
                  >
                    <LogOut className="h-4 w-4 mr-1" /> Logout
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button size="sm" variant="outline">
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-background p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
             {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <span 
                  className="flex items-center gap-2 text-sm font-medium p-2 hover:bg-muted rounded-md cursor-pointer"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </span>
              </Link>
            ))}
            {user ? (
              <div className="border-t pt-4 mt-2 flex flex-col gap-2">
                <span className="text-sm font-medium text-muted-foreground px-2">{user.name}</span>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full justify-start text-destructive hover:text-destructive"
                >
                  <LogOut className="h-4 w-4 mr-2" /> Logout
                </Button>
              </div>
            ) : (
              <div className="border-t pt-4 mt-2 flex flex-col gap-2">
                <Link href="/login">
                  <Button variant="outline" className="w-full">
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="w-full bg-secondary hover:bg-secondary/90">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t bg-white py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <h3 className="font-serif font-bold text-xl mb-4 text-primary">PropValue</h3>
            <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">
              Empowering homeowners with data-driven insights to maximize property value through smart renovations and sustainable upgrades.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/evaluate">Evaluate</Link></li>
              <li><Link href="/recommendations">Case Studies</Link></li>
              <li><Link href="/admin">Admin Portal</Link></li>
            </ul>
          </div>
          <div>
             <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Contact</h4>
             <ul className="space-y-2 text-sm text-muted-foreground">
              <li>support@propvalue.com</li>
              <li>1-800-PROP-VAL</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-xs text-muted-foreground">
          © 2024 Property Value Enhancement System. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
