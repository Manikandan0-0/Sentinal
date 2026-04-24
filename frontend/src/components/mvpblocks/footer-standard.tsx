import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Code,
  Globe,
  Send,
  ArrowDownLeft,
  MessageCircle,
  Shield,
} from 'lucide-react';

const data = () => ({
  navigation: {
    product: [
      { name: 'Threat Intel', href: '#' },
      { name: 'Sentinel-Scan', href: '#' },
      { name: 'Agentic IDS', href: '#' },
      { name: 'Forensics', href: '#' },
    ],
    company: [
      { name: 'About Sentinel', href: '#' },
      { name: 'Security Blog', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Contact', href: '#' },
    ],
    resources: [
      { name: 'Documentation', href: '#' },
      { name: 'API Reference', href: '#' },
      { name: 'Threat Database', href: '#' },
      { name: 'System Status', href: '#' },
    ],
    legal: [
      { name: 'Privacy', href: '#' },
      { name: 'Terms', href: '#' },
      { name: 'Compliance', href: '#' },
    ],
  },
  socialLinks: [
    { icon: Send, label: 'Twitter', href: '#' },
    { icon: Code, label: 'GitHub', href: '#' },
    { icon: MessageCircle, label: 'Discord', href: '#' },
    { icon: Globe, label: 'Website', href: '#' },
  ],
  bottomLinks: [
    { href: '#', label: 'Privacy Policy' },
    { href: '#', label: 'Terms of Service' },
    { href: '#', label: 'Cookie Policy' },
  ],
});

export default function FooterStandard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentYear = new Date().getFullYear();

  if (!mounted) return null;

  return (
    <footer className="mt-20 w-full border-t border-white/10 pt-10 backdrop-blur-xl bg-black/40">
      <div className="relative w-full px-5">
        {/* Top Section */}
        <div className="container m-auto grid grid-cols-1 gap-12 py-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Company Info */}
          <div className="space-y-6 lg:col-span-2">
            <a href="/" className="inline-flex items-center gap-3">
               <div className="bg-primary p-2 rounded-xl">
                 <Shield size={24} color="white" />
               </div>
              <span className="text-xl font-bold tracking-tight">SENTINEL AI</span>
            </a>
            <p className="text-muted-foreground max-w-md text-sm">
              Autonomous security intelligence for modern infrastructures. 
              Real-time threat detection, investigation, and remediation powered by agentic AI.
            </p>
            <div className="flex items-center gap-2">
              <div className="flex gap-2">
                {data().socialLinks.map(({ icon: Icon, label, href }) => (
                  <Button
                    key={label}
                    size="icon"
                    variant="outline"
                    className="hover:bg-primary !border-white/10 cursor-pointer shadow-none transition-all duration-500 hover:scale-110 hover:-rotate-12 hover:text-white"
                  >
                    <a href={href}>
                      <Icon className="h-4 w-4" />
                    </a>
                  </Button>
                ))}
              </div>
            </div>
            
            <form
              onSubmit={(e) => e.preventDefault()}
              className="w-full max-w-md space-y-3 pt-4"
            >
              <label htmlFor="email" className="block text-sm font-medium">
                Security Updates & Bulletins
              </label>
              <div className="relative w-full">
                <Input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  className="h-12 w-full bg-white/5 border-white/10"
                  required
                />
                <Button
                  type="submit"
                  className="absolute top-1.5 right-1.5 cursor-pointer transition-all hover:px-6"
                >
                  Subscribe
                </Button>
              </div>
              <p className="text-muted-foreground text-xs">
                Zero-day alerts and critical patches delivered to your inbox.
              </p>
            </form>
          </div>

          {/* Navigation Links */}
          <div className="grid w-full grid-cols-2 items-start justify-between gap-8 px-5 lg:col-span-3">
            {(['product', 'company', 'resources', 'legal'] as const).map(
              (section) => (
                <div key={section} className="w-full">
                  <h3 className="border-primary mb-4 -ml-5 border-l-2 pl-5 text-sm font-semibold tracking-wider uppercase text-white">
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </h3>
                  <ul className="space-y-3">
                    {data().navigation[section].map((item) => (
                      <li key={item.name}>
                        <a
                          href={item.href}
                          className="group text-muted-foreground hover:text-white -ml-5 inline-flex items-center gap-2 transition-all duration-300 hover:pl-5"
                        >
                          <ArrowDownLeft className="text-primary rotate-[225deg] opacity-0 transition-all duration-300 group-hover:opacity-100" size={14} />
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            )}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="text-muted-foreground container m-auto flex flex-col items-center justify-between gap-4 p-8 text-xs md:flex-row md:px-0 md:text-sm">
          <p className="">
            &copy; {currentYear} Sentinel AI | Secured Globally
          </p>
          <div className="flex items-center gap-4">
            {data().bottomLinks.map(({ href, label }) => (
              <a key={label} href={href} className="hover:text-white transition-colors">
                {label}
              </a>
            ))}
          </div>
        </div>
        <span className="from-primary/5 absolute inset-x-0 bottom-0 left-0 -z-10 h-1/3 w-full bg-gradient-to-t" />
      </div>
    </footer>
  );
}
