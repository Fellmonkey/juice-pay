import { Sparkles } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Pricing", "Security", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Press"],
  Resources: ["Help Center", "Community", "Tutorials", "API"],
  Legal: ["Privacy", "Terms", "Cookies", "Licenses"],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 cursor-pointer">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-juice-lime to-juice-green flex items-center justify-center shadow-[0_4px_12px_rgba(34,197,94,0.3)]">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl text-slate-800">
                Juice<span className="text-juice-green">Pay</span>
              </span>
            </a>
            <p className="mt-3 text-sm text-slate-500 max-w-[200px] leading-relaxed">
              Making investing fun, safe, and accessible for the next
              generation.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-heading font-bold text-sm text-slate-800 mb-3">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-500 hover:text-juice-green transition-colors duration-200 cursor-pointer"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">
            &copy; 2026 Juice Pay. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Twitter", "Instagram", "TikTok"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm text-slate-400 hover:text-juice-green transition-colors duration-200 cursor-pointer"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
