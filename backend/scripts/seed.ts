import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { products } from "../src/db/schema.js";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

const CATALOG = [
  {
    slug: "aurora-headphones",
    name: "Aurora ANC Headphones",
    category: "Audio",
    description: "Hybrid active noise cancellation...",
    priceCents: 2499900, // ₹24,999
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
  },
  {
    slug: "nova-watch",
    name: "Nova Smart Watch Pro",
    category: "Wearables",
    description: "Always-on AMOLED...",
    priceCents: 1999900, // ₹19,999
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
  },
  {
    slug: "pulse-speaker",
    name: "Pulse Go Speaker",
    category: "Audio",
    description: "360° sound...",
    priceCents: 899900, // ₹8,999
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80",
  },
  {
    slug: "vertex-laptop-stand",
    name: "Vertex Aluminum Stand",
    category: "Workspace",
    description: "Ergonomic 6-step height...",
    priceCents: 79900, // ₹799
    imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
  },
  {
    slug: "lumen-keyboard",
    name: "Lumen Mechanical Keyboard",
    category: "Workspace",
    description: "Hot-swappable switches...",
    priceCents: 1599900, // ₹15,999
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80",
  },
  {
    slug: "orbit-mouse",
    name: "Orbit Ergo Mouse",
    category: "Workspace",
    description: "Vertical ergonomic mouse...",
    priceCents: 699900, // ₹6,999
    imageUrl: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&q=80",
  },
  {
    slug: "cascade-monitor-lamp",
    name: "Cascade Monitor Light Bar",
    category: "Workspace",
    description: "Asymmetric optics...",
    priceCents: 999900, // ₹9,999
    imageUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
  },
  {
    slug: "ember-kettle",
    name: "Ember Smart Kettle",
    category: "Home",
    description: "Variable temperature...",
    priceCents: 1299900, // ₹12,999
    imageUrl: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
  },
  {
    slug: "linen-air-purifier",
    name: "Linen HEPA Air Purifier",
    category: "Home",
    description: "CADR 350...",
    priceCents: 2299900, // ₹22,999
    imageUrl: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
  },
  {
    slug: "summit-backpack",
    name: "Summit 28L Backpack",
    category: "Travel",
    description: "Weatherproof shell...",
    priceCents: 1399900, // ₹13,999
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
  },
  {
    slug: "voyage-organizer",
    name: "Voyage Tech Organizer",
    category: "Travel",
    description: "Ripstop panels...",
    priceCents: 459900, // ₹4,599
    imageUrl: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&q=80",
  },
  {
    slug: "apex-mirrorless",
    name: "Apex Mirrorless Body",
    category: "Cameras",
    description: "24 MP BSI sensor...",
    priceCents: 150000000, // ₹15,00,000
    imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
  },
  {
    slug: "prime-lens-35",
    name: "Prime 35mm f/1.4",
    category: "Cameras",
    description: "Nano-coated elements...",
    priceCents: 7999900, // ₹79,999
    imageUrl: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80",
  },
  {
    slug: "nimbus-hub",
    name: "Nimbus USB-C Hub",
    category: "Accessories",
    description: "2× USB-A...",
    priceCents: 799900, // ₹7,999
    imageUrl: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&q=80",
  },
  {
    slug: "solstice-power-bank",
    name: "Solstice 20K Power Bank",
    category: "Accessories",
    description: "20000 mAh...",
    priceCents: 899900, // ₹8,999
    imageUrl: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80",
  },
  {
    slug: "echo-earbuds",
    name: "Echo True Wireless",
    category: "Audio",
    description: "Adaptive ANC...",
    priceCents: 1799900, // ₹17,999
    imageUrl: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80",
  },
  {
    slug: "meridian-desk-mat",
    name: "Meridian Desk Mat XL",
    category: "Workspace",
    description: "900×400 mm...",
    priceCents: 599900, // ₹5,999
    imageUrl: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800&q=80",
  },
  {
    slug: "atlas-water-bottle",
    name: "Atlas Insulated Bottle",
    category: "Travel",
    description: "32 oz vacuum stainless...",
    priceCents: 399900, // ₹3,999
    imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80",
  },
];
async function main() {
 const rows = CATALOG.map((p) => ({
  slug: p.slug,
  name: p.name,
  category: p.category,
  description: p.description,
  priceCents: p.priceCents,
  currency: "inr", // Changed from USD to INR
  imageUrl: p.imageUrl,
  active: true,
}));

  for (const row of rows) {
    await db
      .insert(products)
      .values(row)
      .onConflictDoUpdate({
        target: products.slug,
        set: {
          name: row.name,
          category: row.category,
          description: row.description,
          priceCents: row.priceCents,
          currency: row.currency,
          imageUrl: row.imageUrl,
          active: row.active,
        },
      });
  }
  console.log(`Seed complete (${CATALOG.length} products upserted).`);
  await pool.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});