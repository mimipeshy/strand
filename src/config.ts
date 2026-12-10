export const site={
    name: "Strands Glow",
    tagline: "Your hair. Your glow. Your confidence.",
    announcement: "Hair-care tips, product guides and routines for every hair type"
    
}
export const wpApi = (
  import.meta.env.WP_API_URL ??
  "https://public-api.wordpress.com/wp/v2/sites/strandsandglow.wordpress.com"
).replace(/\/+$/, "");

export const nav =[
    {href: "/", label: "Home"},
    {href:"/hair-care", label: "Hair Care"},
    {href:"/hair-types", label: "Hair Types"},
    {href: "/hair-growth", label: "Hair Growth"},
    {href:"/product-guides", label: "Product Guides"},
    {href: "/about", label: "About"},
    {href: "/blog", label: "Blog"},

]

export const quickLinks=[
    {href: "/", label: "Home"},
    {href:"/hair-care", label: "Hair Care"},
    {href:"/hair-types", label: "Hair Types"},
    {href: "/hair-growth", label: "Hair Growth"},
    {href:"/product-guides", label: "Product Guides"},
    {href: "/about", label: "About"},
    {href: "/blog", label: "Blog"}
]
export const aboutLinks=[
    {href: "/about", label: "About Us"},
    {href:"/our-partners", label: "Our Partners"},
    {href:"/contact", label: "Contact Us"},
    {href: "/affiliate-disclosure", label: "Affiliate Disclosure"}
]
export const legalLinks=[
    {href: "/privacy-policy", label: "Privacy Policy"},
    {href:"/terms-of-service", label: "Terms of Service"},
    {href:"/cookie-policy", label: "Cookie Policy"},

]

export interface Partner {
    name: string;
    href?: string;
    logo?: string;
    placeholder?: boolean;
}

export const partners: Partner[] = [
  { name: "Amazon", logo: "/images/amazon.jpg", href: "https://amazon.co.uk" },
  { name: "Cantu", logo: "/images/cantu.png", href: "https://example.com/brand-two" },
  { name: "Dove", logo: "/images/dove.png" },
   { name: "GHD", logo: "/images/ghd.jpg" },
];

export const socials: { label: string; href: string } [] = [];
