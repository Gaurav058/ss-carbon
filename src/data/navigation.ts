export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products", hasDropdown: true },
  { label: "Applications", href: "/applications" },
  { label: "Quality", href: "/quality" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Contact", href: "/contact" },
];

export const PRODUCT_DROPDOWN_LINKS = [
  {
    label: "All Products Overview",
    href: "/products",
    sublabel: "Compare PI & TR across Powder and Beads",
  },
  {
    label: "SS Carbon – PI Powder",
    href: "/products/pi-powder",
    sublabel: "Grade PI • Powder Form",
  },
  {
    label: "SS Carbon – PI Beads",
    href: "/products/pi-beads",
    sublabel: "Grade PI • Beads Form",
  },
  {
    label: "SS Carbon – TR Powder",
    href: "/products/tr-powder",
    sublabel: "Grade TR • Powder Form",
  },
  {
    label: "SS Carbon – TR Beads",
    href: "/products/tr-beads",
    sublabel: "Grade TR • Beads Form",
  },
];
