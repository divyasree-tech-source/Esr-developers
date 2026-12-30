export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const brand = {
  name: "ESR Developers",
  short: "ESR",
  tagline: "Find. Buy. Live Better.",
  email: "hello@esrdevelopers.com",
  phone: "+91 90142 80629",
  /** WhatsApp number in international format, digits only */
  whatsapp: "919014280629",
  address: ["Plot 24, Botanical Garden Road", "Kondapur, Hyderabad, Telangana 500084"],
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export type PropertyType =
  | "Apartments"
  | "Houses"
  | "Villas"
  | "Condos"
  | "Townhouses"
  | "Land";

export const propertyTypes: { name: PropertyType; count: string; icon: string; photo: string }[] = [
  { name: "Apartments", count: "1,245 Listings", icon: "apartments", photo: "photo-1545324418-cc1a3fa10c00" },
  { name: "Houses", count: "2,345 Listings", icon: "houses", photo: "photo-1570129477492-45c003edd2be" },
  { name: "Villas", count: "856 Listings", icon: "villas", photo: "photo-1613490493576-7fde63acd811" },
  { name: "Condos", count: "1,032 Listings", icon: "condos", photo: "photo-1582407947304-fd86f028f716" },
  { name: "Townhouses", count: "645 Listings", icon: "townhouses", photo: "photo-1605276374104-dee2a0ed3cd6" },
  { name: "Land", count: "321 Listings", icon: "land", photo: "photo-1500382017468-9049fed747ef" },
];

export type City = "Hyderabad" | "Vijayawada" | "Guntur";
export const cities: { name: City; state: string }[] = [
  { name: "Hyderabad", state: "Telangana" },
  { name: "Vijayawada", state: "Andhra Pradesh" },
  { name: "Guntur", state: "Andhra Pradesh" },
];

export type Property = {
  id: string;
  title: string;
  /** "Area, City" */
  location: string;
  area: string;
  city: City;
  price: number;
  status: "For Sale" | "For Rent";
  type: PropertyType;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
};

type Row = Omit<Property, "location">;
const rows: Row[] = [
  { id: "jubilee-hills-villa", title: "Luxury Villa in Jubilee Hills", area: "Jubilee Hills", city: "Hyderabad", price: 85000000, status: "For Sale", type: "Villas", beds: 5, baths: 6, sqft: 6200, image: "photo-1512917774080-9991f1c4c750" },
  { id: "kondapur-apartment", title: "Modern 3BHK Apartment", area: "Kondapur", city: "Hyderabad", price: 55000, status: "For Rent", type: "Apartments", beds: 3, baths: 3, sqft: 1850, image: "photo-1600607687939-ce8a6c25118c" },
  { id: "kukatpally-family-house", title: "Family House in Kukatpally", area: "Kukatpally", city: "Hyderabad", price: 16500000, status: "For Sale", type: "Houses", beds: 3, baths: 3, sqft: 2100, image: "photo-1570129477492-45c003edd2be" },
  { id: "gachibowli-condo", title: "Gated Community Flat", area: "Gachibowli", city: "Hyderabad", price: 12500000, status: "For Sale", type: "Condos", beds: 2, baths: 2, sqft: 1280, image: "photo-1502672260266-1c1ef2d93688" },
  { id: "miyapur-townhouse", title: "Spacious Townhouse", area: "Miyapur", city: "Hyderabad", price: 42000, status: "For Rent", type: "Townhouses", beds: 3, baths: 3, sqft: 1900, image: "photo-1568605114967-8130f3a36994" },
  { id: "kokapet-hillside-villa", title: "Hillside Modern Villa", area: "Kokapet", city: "Hyderabad", price: 58000000, status: "For Sale", type: "Villas", beds: 4, baths: 5, sqft: 4400, image: "photo-1600596542815-ffad4c1539a9" },
  { id: "poranki-villa", title: "Palm Court Villa", area: "Poranki", city: "Vijayawada", price: 24000000, status: "For Sale", type: "Villas", beds: 4, baths: 4, sqft: 3600, image: "photo-1613490493576-7fde63acd811" },
  { id: "madhapur-loft", title: "Sunlit Loft near HITEC City", area: "Madhapur", city: "Hyderabad", price: 38000, status: "For Rent", type: "Apartments", beds: 1, baths: 1, sqft: 900, image: "photo-1522708323590-d24dbb6b0267" },
  { id: "manikonda-glass-house", title: "Glass House by the Lake", area: "Manikonda", city: "Hyderabad", price: 32000000, status: "For Sale", type: "Houses", beds: 4, baths: 4, sqft: 3100, image: "photo-1580587771525-78b9dba3b914" },
  { id: "gunadala-family-home", title: "Independent Family Home", area: "Gunadala", city: "Vijayawada", price: 11000000, status: "For Sale", type: "Houses", beds: 3, baths: 3, sqft: 2400, image: "photo-1564013799919-ab600027ffc6" },
  { id: "benz-circle-condo", title: "Skyline Condo at Benz Circle", area: "Benz Circle", city: "Vijayawada", price: 28000, status: "For Rent", type: "Condos", beds: 2, baths: 2, sqft: 1250, image: "photo-1545324418-cc1a3fa10c00" },
  { id: "brodipet-townhouse", title: "Corner Townhouse", area: "Brodipet", city: "Guntur", price: 9500000, status: "For Sale", type: "Townhouses", beds: 3, baths: 3, sqft: 1950, image: "photo-1605276374104-dee2a0ed3cd6" },
  { id: "amaravati-road-plot", title: "Open Plot on Amaravati Road", area: "Amaravati Road", city: "Guntur", price: 6200000, status: "For Sale", type: "Land", beds: 0, baths: 0, sqft: 2400, image: "photo-1500382017468-9049fed747ef" },
  { id: "banjara-hills-penthouse", title: "Banjara Hills Penthouse", area: "Banjara Hills", city: "Hyderabad", price: 42000000, status: "For Sale", type: "Apartments", beds: 4, baths: 4, sqft: 3800, image: "photo-1600585154340-be6161a56a0c" },
  { id: "kondapur-villa", title: "Gated Villa in Kondapur", area: "Kondapur", city: "Hyderabad", price: 36000000, status: "For Sale", type: "Villas", beds: 4, baths: 5, sqft: 3900, image: "photo-1600566753190-17f0baa2a6c3" },
  { id: "kukatpally-apartment", title: "2BHK near KPHB Metro", area: "Kukatpally", city: "Hyderabad", price: 32000, status: "For Rent", type: "Apartments", beds: 2, baths: 2, sqft: 1150, image: "photo-1560448204-e02f11c3d0e2" },
  { id: "gachibowli-rental", title: "Furnished 3BHK in Gachibowli", area: "Gachibowli", city: "Hyderabad", price: 75000, status: "For Rent", type: "Apartments", beds: 3, baths: 3, sqft: 1950, image: "photo-1493809842364-78817add7ffb" },
  { id: "kunchanapalli-house", title: "Garden House near the Highway", area: "Kunchanapalli", city: "Guntur", price: 8800000, status: "For Sale", type: "Houses", beds: 3, baths: 2, sqft: 1800, image: "photo-1568605114967-8130f3a36994" },
  { id: "vijayawada-plot", title: "Corner Plot in Tadigadapa", area: "Tadigadapa", city: "Vijayawada", price: 7500000, status: "For Sale", type: "Land", beds: 0, baths: 0, sqft: 2700, image: "photo-1500382017468-9049fed747ef" },
  { id: "chebrolu-plot", title: "Budget Plot near Chebrolu", area: "Chebrolu", city: "Guntur", price: 750000, status: "For Sale", type: "Land", beds: 0, baths: 0, sqft: 1350, image: "photo-1500382017468-9049fed747ef" },
  { id: "pedakakani-plot", title: "Gated Layout Plot", area: "Pedakakani", city: "Guntur", price: 1650000, status: "For Sale", type: "Land", beds: 0, baths: 0, sqft: 1800, image: "photo-1500382017468-9049fed747ef" },
  { id: "gannavaram-plot", title: "Airport Road Plot", area: "Gannavaram", city: "Vijayawada", price: 2200000, status: "For Sale", type: "Land", beds: 0, baths: 0, sqft: 2000, image: "photo-1500382017468-9049fed747ef" },
  { id: "ramavarappadu-1bhk", title: "Compact 1BHK Flat", area: "Ramavarappadu", city: "Vijayawada", price: 3200000, status: "For Sale", type: "Apartments", beds: 1, baths: 1, sqft: 650, image: "photo-1522708323590-d24dbb6b0267" },
  { id: "lakshmipuram-2bhk", title: "2BHK in Lakshmipuram", area: "Lakshmipuram", city: "Guntur", price: 4800000, status: "For Sale", type: "Apartments", beds: 2, baths: 2, sqft: 1100, image: "photo-1560448204-e02f11c3d0e2" },
  { id: "miyapur-2bhk", title: "2BHK near Miyapur Metro", area: "Miyapur", city: "Hyderabad", price: 7200000, status: "For Sale", type: "Apartments", beds: 2, baths: 2, sqft: 1180, image: "photo-1600607687939-ce8a6c25118c" },
  { id: "kukatpally-3bhk", title: "3BHK Gated Flat in KPHB", area: "Kukatpally", city: "Hyderabad", price: 9400000, status: "For Sale", type: "Condos", beds: 3, baths: 3, sqft: 1560, image: "photo-1502672260266-1c1ef2d93688" },
];
export const properties: Property[] = rows.map((r) => ({ ...r, location: `${r.area}, ${r.city}` }));

export const stateOf = (city: City) => (city === "Hyderabad" ? "Telangana" : "Andhra Pradesh");
/** text a location search is matched against: title, area, city and state */
export const searchText = (p: Property) => `${p.title} ${p.location} ${stateOf(p.city)}`.toLowerCase();

/* Neighbourhoods we highlight on the home page */
export const areas = [
  { name: "Kondapur", city: "Hyderabad", note: "Close to HITEC City and top IT parks" },
  { name: "Gachibowli", city: "Hyderabad", note: "Near the University of Hyderabad and ISB" },
  { name: "Kukatpally", city: "Hyderabad", note: "Metro connected, schools and malls nearby" },
  { name: "Jubilee Hills", city: "Hyderabad", note: "Premium villas on quiet, green streets" },
  { name: "Kokapet", city: "Hyderabad", note: "Fast growing, minutes from the Outer Ring Road" },
  { name: "Madhapur", city: "Hyderabad", note: "Walk to offices, cafes and Durgam Cheruvu" },
  { name: "Benz Circle", city: "Vijayawada", note: "The heart of Vijayawada's business district" },
  { name: "Poranki", city: "Vijayawada", note: "Calm villas along the Eluru canal" },
  { name: "Gunadala", city: "Vijayawada", note: "Family homes near schools and hospitals" },
  { name: "Brodipet", city: "Guntur", note: "Central Guntur with every daily need close by" },
  { name: "Amaravati Road", city: "Guntur", note: "Open plots on the road to the capital region" },
].map((a) => {
  const list = properties.filter((p) => p.area === a.name);
  const sale = list.filter((p) => p.status === "For Sale").map((p) => p.price);
  return {
    ...a,
    state: stateOf(a.city as City),
    count: list.length,
    image: list[0]?.image ?? "photo-1570129477492-45c003edd2be",
    from: sale.length ? Math.min(...sale) : undefined,
  };
});

/* Indian rupee formatting: crores and lakhs for sale prices, full amount for monthly rent */
const trim = (n: number) => n.toFixed(2).replace(/\.?0+$/, "");
export const formatINR = (amount: number) => {
  if (amount >= 1e7) return `₹${trim(amount / 1e7)} Cr`;
  if (amount >= 1e5) return `₹${trim(amount / 1e5)} Lakh`;
  return "₹" + amount.toLocaleString("en-IN");
};
export const formatPrice = (p: Property) =>
  p.status === "For Rent" ? `₹${p.price.toLocaleString("en-IN")} /mo` : formatINR(p.price);

export const testimonials = [
  { quote: "ESR Developers made finding our dream home so easy. The team was professional, helpful, and always available.", name: "Sravani Reddy", location: "Kondapur, Hyderabad", avatar: "photo-1494790108377-be9c29b29330" },
  { quote: "The best real estate experience I've ever had. Highly recommend ESR Developers to anyone looking to buy or rent.", name: "Rahul Varma", location: "Kukatpally, Hyderabad", avatar: "photo-1507003211169-0a1dd7228f2d" },
  { quote: "I sold my property in record time with ESR Developers. Their marketing and support were outstanding.", name: "Lakshmi Prasanna", location: "Benz Circle, Vijayawada", avatar: "photo-1438761681033-6461ffad8d80" },
  { quote: "They handled every document and every viewing for us. We moved in three weeks earlier than planned.", name: "Kiran Kumar", location: "Brodipet, Guntur", avatar: "photo-1500648767791-00dcc994a43e" },
  { quote: "Clear pricing, honest advice and no pressure at all. Our agent felt like a friend by the end.", name: "Ananya Rao", location: "Gachibowli, Hyderabad", avatar: "photo-1544005313-94ddf0286df2" },
];

export const team = [
  { name: "Srinivas Reddy", role: "Founder & CEO", city: "Hyderabad", bio: "Started ESR with twelve townhouses in Kukatpally and still visits every site.", avatar: "photo-1472099645785-5658abf4ff4e" },
  { name: "Priya Sharma", role: "Head of Sales", city: "Kondapur", bio: "Leads the agents who help families find the right home across Hyderabad.", avatar: "photo-1580489944761-15a19d654956" },
  { name: "Arjun Varma", role: "Senior Agent", city: "Gachibowli", bio: "Knows every gated community between HITEC City and the Outer Ring Road.", avatar: "photo-1519085360753-af0119f7cbe7" },
  { name: "Lakshmi Devi", role: "Property Manager", city: "Vijayawada", bio: "Keeps rentals in Benz Circle and Poranki running without a single missed call.", avatar: "photo-1544005313-94ddf0286df2" },
  { name: "Ravi Teja", role: "Site Engineer", city: "Kokapet", bio: "Checks every slab, beam and handover before a family gets the keys.", avatar: "photo-1507003211169-0a1dd7228f2d" },
  { name: "Sneha Rao", role: "Home Loan Advisor", city: "Kukatpally", bio: "Finds the right bank and rate, and handles the paperwork for you.", avatar: "photo-1494790108377-be9c29b29330" },
  { name: "Karthik Naidu", role: "Branch Head, Guntur", city: "Guntur", bio: "Runs our Brodipet office and the plots along Amaravati Road.", avatar: "photo-1500648767791-00dcc994a43e" },
  { name: "Divya Krishna", role: "Interior Designer", city: "Madhapur", bio: "Turns bare flats into warm homes, on time and on budget.", avatar: "photo-1438761681033-6461ffad8d80" },
];

export const blogPosts = [
  { slug: "first-home-checklist", title: "The first home checklist: 12 things to sort before you make an offer", excerpt: "From mortgage pre approval to inspection day, here is the order we walk every first time buyer through.", category: "Buying", date: "Dec 9, 2026", read: "7 min read", image: "photo-1560518883-ce09059eeffa" },
  { slug: "staging-that-sells", title: "Home staging that actually moves the price", excerpt: "Light, layout and a few square metres of empty floor. What our listings data says about staging.", category: "Selling", date: "Nov 27, 2026", read: "5 min read", image: "photo-1586023492125-27b2c045efd7" },
  { slug: "renting-vs-buying-2027", title: "Renting or buying in 2027: running the real numbers", excerpt: "We compared five cities over a seven year horizon, including the costs most calculators leave out.", category: "Market", date: "Nov 14, 2026", read: "9 min read", image: "photo-1493809842364-78817add7ffb" },
  { slug: "condo-fees-explained", title: "Condo fees explained: what you pay for and what to ask", excerpt: "Reserve funds, special assessments and the three documents to request before you sign.", category: "Guides", date: "Oct 30, 2026", read: "6 min read", image: "photo-1545324418-cc1a3fa10c00" },
  { slug: "smart-home-upgrades", title: "Five smart home upgrades buyers notice first", excerpt: "Small upgrades under ₹2 lakh that show up again and again in buyer feedback.", category: "Design", date: "Oct 18, 2026", read: "4 min read", image: "photo-1600566753190-17f0baa2a6c3" },
  { slug: "neighbourhood-research", title: "How to research a neighbourhood in one weekend", excerpt: "Commute tests, school visits and the late night walk. A practical plan for your shortlist.", category: "Buying", date: "Oct 2, 2026", read: "6 min read", image: "photo-1582407947304-fd86f028f716" },
];
