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
    sublabel: "Compare P1 & TR across Powder and Beads",
  },
  {
    label: "SS Carbon – P1 Powder",
    href: "/products/p1-powder",
    sublabel: "Grade P1 • Powder Form",
  },
  {
    label: "SS Carbon – P1 Beads",
    href: "/products/p1-beads",
    sublabel: "Grade P1 • Beads Form",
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
