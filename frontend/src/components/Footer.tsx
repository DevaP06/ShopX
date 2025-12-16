export const Footer = () => {
  const footerLinks = [
    {
      title: "Get to Know Us",
      links: ["Careers", "Blog", "About ShopZone", "Investor Relations", "ShopZone Devices"],
    },
    {
      title: "Make Money with Us",
      links: ["Sell products", "Sell on ShopZone Business", "Become an Affiliate", "Advertise Your Products"],
    },
    {
      title: "Payment Products",
      links: ["ShopZone Business Card", "Shop with Points", "Reload Your Balance", "Currency Converter"],
    },
    {
      title: "Let Us Help You",
      links: ["Your Account", "Your Orders", "Shipping Rates", "Returns & Replacements", "Help"],
    },
  ];

  return (
    <footer className="bg-header text-header-foreground">
      {/* Back to Top */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-full bg-nav hover:bg-nav/80 py-4 text-sm transition-colors"
      >
        Back to top
      </button>

      {/* Links Section */}
      <div className="max-w-7xl mx-auto py-10 px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold mb-3">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-header-foreground/80 hover:text-header-foreground hover:underline">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-header-foreground/20">
        <div className="max-w-7xl mx-auto py-6 px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold">shop</span>
              <span className="text-2xl font-bold text-primary">zone</span>
            </div>
            <p className="text-sm text-header-foreground/60">
              © 2024 ShopZone, Inc. or its affiliates
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
