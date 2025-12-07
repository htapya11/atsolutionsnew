import { Link, useLocation } from "wouter";

export function Footer() {
  const [location] = useLocation();

  const handleLogoClick = (e: React.MouseEvent) => {
    if (location === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleInquireClick = () => {
    if (location === "/book") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-black border-t border-white/5 py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          <div className="col-span-1 md:col-span-2">
            <Link href="/">
              <a 
                className="text-2xl font-serif font-bold text-white mb-6 block mx-auto md:mx-0"
                onClick={handleLogoClick}
              >
                A&T<span className="text-white/60"> SOLUTIONS</span>
              </a>
            </Link>
            <p className="text-white/60 max-w-md font-light mx-auto md:mx-0">
              Redefining the intersection of artificial intelligence and human enterprise. 
              We build the systems that power tomorrow's industry leaders.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-6 tracking-wide">Sitemap</h4>
            <ul className="space-y-4">
              <li><a href="/#solutions" className="text-white/60 hover:text-white transition-colors text-sm">Solutions</a></li>
              <li><a href="/#case-studies" className="text-white/60 hover:text-white transition-colors text-sm">Case Studies</a></li>
              <li><a href="/#methodology" className="text-white/60 hover:text-white transition-colors text-sm">Our Process</a></li>
              <li><a href="/#team" className="text-white/60 hover:text-white transition-colors text-sm">Leadership</a></li>
              <li><a href="/#faq" className="text-white/60 hover:text-white transition-colors text-sm">Common Inquiries</a></li>
              <li>
                <Link href="/book">
                  <a 
                    className="text-white/60 hover:text-white transition-colors text-sm"
                    onClick={handleInquireClick}
                  >
                    Inquire
                  </a>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-6 tracking-wide">Connect</h4>
            <ul className="space-y-4">
              <li><a href="mailto:saif@atsolutionsai.com" className="text-white/60 hover:text-white transition-colors text-sm">saif@atsolutionsai.com</a></li>
              <li><a href="mailto:huzefa@atsolutionsai.com" className="text-white/60 hover:text-white transition-colors text-sm">huzefa@atsolutionsai.com</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-white/40 text-xs text-center md:text-left">
          <p>&copy; 2026 A&T AI Solutions LLC. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy"><a className="hover:text-white/60">Privacy Policy</a></Link>
            <Link href="/security"><a className="hover:text-white/60">Security & DPA</a></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
