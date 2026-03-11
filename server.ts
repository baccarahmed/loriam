import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import cookieParser from "cookie-parser";
import multer from "multer";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

  // Ensure uploads directory exists
  const uploadsDir = path.resolve(__dirname, "uploads");
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 200 * 1024 * 1024 } // 200MB limit for videos
});

const JWT_SECRET = process.env.JWT_SECRET || "loriam-secret-key-2024";

const db = new Database("loriam.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name_fr TEXT NOT NULL,
    name_en TEXT NOT NULL,
    description_fr TEXT,
    description_en TEXT,
    price REAL NOT NULL,
    category TEXT NOT NULL,
    image_url TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name_fr TEXT NOT NULL,
    name_en TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    customer_name TEXT NOT NULL,
    address TEXT NOT NULL,
    phone TEXT NOT NULL,
    items TEXT NOT NULL,
    total REAL NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS gallery (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    image_url TEXT NOT NULL,
    title_fr TEXT,
    title_en TEXT
  );

  CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_name TEXT NOT NULL,
    comment_fr TEXT NOT NULL,
    comment_en TEXT NOT NULL,
    rating INTEGER DEFAULT 5
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    user_id INTEGER,
    user_name TEXT NOT NULL,
    rating INTEGER NOT NULL,
    comment TEXT NOT NULL,
    date TEXT NOT NULL,
    FOREIGN KEY(product_id) REFERENCES products(id)
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
`);

// Migration: Add user_id to orders if it doesn't exist
try {
  db.prepare("ALTER TABLE orders ADD COLUMN user_id INTEGER").run();
} catch (e: any) {
  if (!e.message.includes("duplicate column name")) {
    console.error("Migration error (orders):", e.message);
  }
}

// Migration: Add user_id to reviews if it doesn't exist
try {
  db.prepare("ALTER TABLE reviews ADD COLUMN user_id INTEGER").run();
} catch (e: any) {
  if (!e.message.includes("duplicate column name")) {
    console.error("Migration error (reviews):", e.message);
  }
}

// Seed data if empty
const seedDatabase = () => {
  const productCount = db.prepare("SELECT COUNT(*) as count FROM products").get() as { count: number };
  if (productCount.count === 0) {
    // Seed Categories
    const insertCat = db.prepare("INSERT INTO categories (name_fr, name_en) VALUES (?, ?)");
    insertCat.run("Pâtisserie", "Pastry");
    insertCat.run("Gâteaux", "Cakes");
    insertCat.run("Traiteur", "Catering");

    // Seed Products
    const insertProd = db.prepare(`
      INSERT INTO products (name_fr, name_en, description_fr, description_en, price, category, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const seedProducts = [
      ["Croissant Pur Beurre", "Butter Croissant", "Un classique croustillant et fondant.", "A crispy and melting classic.", 2.50, "pastry", "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800"],
      ["Éclair au Chocolat", "Chocolate Eclair", "Pâte à choux fine et crème onctueuse.", "Fine choux pastry and creamy cream.", 3.80, "pastry", "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&q=80&w=800"],
      ["Tarte aux Framboises", "Raspberry Tart", "Framboises fraîches sur crème pâtissière.", "Fresh raspberries on pastry cream.", 5.50, "pastry", "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=800"],
      ["Gâteau de Mariage Élégance", "Elegance Wedding Cake", "Trois étages de pur délice personnalisé.", "Three tiers of pure personalized delight.", 450.00, "cake", "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800"],
      ["Plateau Traiteur Prestige", "Prestige Catering Platter", "Assortiment de bouchées salées fines.", "Assortment of fine savory bites.", 85.00, "catering", "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&q=80&w=800"],
      ["Macarons Assortis (12pcs)", "Assorted Macarons (12pcs)", "Coffret de saveurs artisanales.", "Box of artisanal flavors.", 24.00, "pastry", "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&q=80&w=800"],
      ["Paris-Brest Signature", "Signature Paris-Brest", "Crème mousseline pralinée et chou croquant.", "Praline mousseline cream and crunchy choux.", 6.50, "pastry", "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&q=80&w=800"],
      ["Entremet Mangue Passion", "Mango Passion Entremet", "Mousse légère et insert fruité exotique.", "Light mousse and exotic fruity insert.", 45.00, "cake", "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&q=80&w=800"],
      ["Buffet Cocktail Dinatoire", "Cocktail Dinner Buffet", "Sélection gourmande pour 10 personnes.", "Gourmet selection for 10 people.", 250.00, "catering", "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800"],
    ];

    for (const p of seedProducts) {
      insertProd.run(...p);
    }
  }

  const adminExists = db.prepare("SELECT * FROM users WHERE email = ?").get("admin@loriam.fr");
  if (!adminExists) {
    const hashedPassword = bcrypt.hashSync("admin123", 10);
    db.prepare("INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)").run("admin@loriam.fr", hashedPassword, "Admin Loriam", "admin");
  }

  const settingsCount = db.prepare("SELECT COUNT(*) as count FROM settings").get() as { count: number };
  if (settingsCount.count === 0) {
    const insertSetting = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
    insertSetting.run("instagram", "https://instagram.com/loriam");
    insertSetting.run("facebook", "https://facebook.com/loriam");
    insertSetting.run("location", "12 Rue de la Pâtisserie, Paris");
    insertSetting.run("phone", "+33 1 23 45 67 89");
  }

  const galleryCount = db.prepare("SELECT COUNT(*) as count FROM gallery").get() as { count: number };
  if (galleryCount.count === 0) {
    const insertGallery = db.prepare("INSERT INTO gallery (image_url, title_fr, title_en) VALUES (?, ?, ?)");
    const seedGallery = [
      ["https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800", "Donut Gourmand", "Gourmet Donut"],
      ["https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800", "Gâteau de Fête", "Party Cake"],
      ["https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&q=80&w=800", "Macarons Colorés", "Colorful Macarons"],
      ["https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800", "Pain Artisanal", "Artisanal Bread"],
      ["https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=800", "Gâteau au Chocolat", "Chocolate Cake"],
      ["https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=800", "Pâtisserie Fine", "Fine Pastry"],
      ["https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&q=80&w=800", "Fraises & Crème", "Strawberries & Cream"],
      ["https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&q=80&w=800", "Cupcake Festif", "Festive Cupcake"],
    ];
    for (const g of seedGallery) {
      insertGallery.run(...g);
    }
  }
};

seedDatabase();

// Auth Middleware
const authenticate = (req: any, res: any, next: any) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};

const isAdmin = (req: any, res: any, next: any) => {
  if (req.user?.role !== "admin") return res.status(403).json({ error: "Forbidden" });
  next();
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
  });

  app.use(cors());
  app.use(cookieParser());
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // --- Auth Routes ---
  app.post("/api/auth/register", (req, res) => {
    const { email, password, name } = req.body;
    try {
      const hashedPassword = bcrypt.hashSync(password, 10);
      const info = db.prepare("INSERT INTO users (email, password, name) VALUES (?, ?, ?)").run(email, hashedPassword, name);
      res.json({ id: info.lastInsertRowid });
    } catch (err) {
      res.status(400).json({ error: "Email already exists" });
    }
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as any;
    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET);
    res.cookie("token", token, { 
      httpOnly: true, 
      secure: process.env.NODE_ENV === "production", 
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" 
    });
    res.json({ id: user.id, email: user.email, role: user.role, name: user.name });
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ message: "Logged out" });
  });

  app.get("/api/auth/me", (req: any, res) => {
    const token = req.cookies.token;
    if (!token) return res.json({ user: null });
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      res.json(decoded);
    } catch (err) {
      res.json({ user: null });
    }
  });

  // --- Public Routes ---
  app.get("/api/products", (req, res) => {
    try {
      const rows = db.prepare(`
        SELECT 
          p.id, p.name_fr, p.name_en, p.description_fr, p.description_en,
          p.price, p.category, p.image_url,
          COALESCE(AVG(r.rating), 0) AS avg_rating,
          COUNT(r.id) AS reviews_count
        FROM products p
        LEFT JOIN reviews r ON r.product_id = p.id
        GROUP BY p.id
        ORDER BY p.id DESC
      `).all() as any[];
      res.json(rows);
    } catch (err: any) {
      console.error("GET /api/products failed:", err?.message || err);
      // Fallback to basic list if join fails
      try {
        const products = db.prepare("SELECT * FROM products").all();
        res.json(products);
      } catch {
        res.status(500).json({ error: "Internal Server Error" });
      }
    }
  });

  app.get("/api/categories", (req, res) => {
    const categories = db.prepare("SELECT * FROM categories").all();
    res.json(categories);
  });

  app.get("/api/settings", (req, res) => {
    const settings = db.prepare("SELECT * FROM settings").all();
    const settingsObj = settings.reduce((acc: any, s: any) => {
      acc[s.key] = s.value;
      return acc;
    }, {});
    res.json(settingsObj);
  });

  app.get("/api/testimonials", (req, res) => {
    const testimonials = db.prepare("SELECT * FROM testimonials").all();
    res.json(testimonials);
  });

  app.get("/api/gallery", (req, res) => {
    const rows = db.prepare("SELECT * FROM gallery").all() as any[];
    const filtered = rows.filter((g) => {
      const url: string = g.image_url || "";
      if (!url) return false;
      if (url.startsWith("http://") || url.startsWith("https://")) {
        return true;
      }
      const rel = url.startsWith("/") ? url : `/${url}`;
      // Only filter local uploads path
      if (rel.startsWith("/uploads/")) {
        const filename = rel.replace("/uploads/", "");
        const filePath = path.join(uploadsDir, filename);
        return fs.existsSync(filePath);
      }
      return true;
    });
    res.json(filtered);
  });

  // --- User Routes ---
  app.post("/api/orders", (req: any, res) => {
    const { customer_name, address, phone, items, total, user_id } = req.body;
    const info = db.prepare(`
      INSERT INTO orders (customer_name, address, phone, items, total, user_id)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(customer_name, address, phone, JSON.stringify(items), total, user_id || null);
    res.json({ id: info.lastInsertRowid });
  });

  app.get("/api/user/orders", authenticate, (req: any, res) => {
    const orders = db.prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC").all(req.user.id);
    res.json(orders);
  });

  // --- Admin Routes ---
  app.get("/api/admin/orders", authenticate, isAdmin, (req, res) => {
    const orders = db.prepare("SELECT * FROM orders ORDER BY created_at DESC").all();
    res.json(orders);
  });

  app.patch("/api/admin/orders/:id", authenticate, isAdmin, (req, res) => {
    const { status } = req.body;
    db.prepare("UPDATE orders SET status = ? WHERE id = ?").run(status, req.params.id);
    res.json({ success: true });
  });

  app.post("/api/admin/products", authenticate, isAdmin, (req, res) => {
    const { name_fr, name_en, description_fr, description_en, price, category, image_url } = req.body;
    const info = db.prepare(`
      INSERT INTO products (name_fr, name_en, description_fr, description_en, price, category, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(name_fr, name_en, description_fr, description_en, price, category, image_url);
    res.json({ id: info.lastInsertRowid });
  });

  app.put("/api/admin/products/:id", authenticate, isAdmin, (req, res) => {
    const { name_fr, name_en, description_fr, description_en, price, category, image_url } = req.body;
    db.prepare(`
      UPDATE products 
      SET name_fr = ?, name_en = ?, description_fr = ?, description_en = ?, price = ?, category = ?, image_url = ?
      WHERE id = ?
    `).run(name_fr, name_en, description_fr, description_en, price, category, image_url, req.params.id);
    res.json({ success: true });
  });

  app.delete("/api/admin/products/:id", authenticate, isAdmin, (req, res) => {
    db.prepare("DELETE FROM products WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.post("/api/admin/settings", authenticate, isAdmin, (req, res) => {
    const { key, value } = req.body;
    db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)").run(key, value);
    res.json({ success: true });
  });

  app.get("/api/admin/categories", authenticate, isAdmin, (req, res) => {
    const categories = db.prepare("SELECT * FROM categories").all();
    res.json(categories);
  });

  app.get("/api/admin/gallery", authenticate, isAdmin, (req, res) => {
    const gallery = db.prepare("SELECT * FROM gallery").all();
    res.json(gallery);
  });

  app.get("/api/admin/testimonials", authenticate, isAdmin, (req, res) => {
    const testimonials = db.prepare("SELECT * FROM testimonials").all();
    res.json(testimonials);
  });

  app.get("/api/admin/reviews", authenticate, isAdmin, (req, res) => {
    try {
      const reviews = db.prepare("SELECT * FROM reviews").all();
      res.json(reviews);
    } catch (err: any) {
      console.error("GET /api/admin/reviews failed:", err?.message || err);
      res.json([]);
    }
  });

  app.delete("/api/admin/gallery/:id", authenticate, isAdmin, (req, res) => {
    db.prepare("DELETE FROM gallery WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  app.delete("/api/admin/testimonials/:id", authenticate, isAdmin, (req, res) => {
    db.prepare("DELETE FROM testimonials WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Categories CRUD
  app.post("/api/admin/categories", authenticate, isAdmin, (req, res) => {
    const { name_fr, name_en } = req.body;
    const info = db.prepare("INSERT INTO categories (name_fr, name_en) VALUES (?, ?)").run(name_fr, name_en);
    res.json({ id: info.lastInsertRowid });
  });

  app.put("/api/admin/categories/:id", authenticate, isAdmin, (req, res) => {
    const { name_fr, name_en } = req.body;
    db.prepare("UPDATE categories SET name_fr = ?, name_en = ? WHERE id = ?").run(name_fr, name_en, req.params.id);
    res.json({ success: true });
  });

  app.delete("/api/admin/categories/:id", authenticate, isAdmin, (req, res) => {
    db.prepare("DELETE FROM categories WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Gallery CRUD
  app.post("/api/admin/gallery", authenticate, isAdmin, (req, res) => {
    const { image_url, title_fr, title_en } = req.body;
    const info = db.prepare("INSERT INTO gallery (image_url, title_fr, title_en) VALUES (?, ?, ?)").run(image_url, title_fr, title_en);
    res.json({ id: info.lastInsertRowid });
  });

  app.put("/api/admin/gallery/:id", authenticate, isAdmin, (req, res) => {
    const { image_url, title_fr, title_en } = req.body;
    db.prepare("UPDATE gallery SET image_url = ?, title_fr = ?, title_en = ? WHERE id = ?").run(image_url, title_fr, title_en, req.params.id);
    res.json({ success: true });
  });

  // Testimonials CRUD
  app.post("/api/admin/testimonials", authenticate, isAdmin, (req, res) => {
    const { user_name, comment_fr, comment_en, rating } = req.body;
    const info = db.prepare("INSERT INTO testimonials (user_name, comment_fr, comment_en, rating) VALUES (?, ?, ?, ?)").run(user_name, comment_fr, comment_en, rating);
    res.json({ id: info.lastInsertRowid });
  });

  // Reviews CRUD
  app.delete("/api/admin/reviews/:id", authenticate, isAdmin, (req, res) => {
    db.prepare("DELETE FROM reviews WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // --- Reviews (User) ---
  // List reviews for a product
  app.get("/api/products/:id/reviews", (req, res) => {
    try {
      const productId = Number(req.params.id);
      if (!Number.isFinite(productId)) {
        return res.json([]);
      }
      const stmt = db.prepare("SELECT * FROM reviews WHERE product_id = ? ORDER BY id DESC");
      const rows = stmt.all(productId) as any[];
      res.json(rows);
    } catch (err: any) {
      console.error("GET /api/products/:id/reviews failed:", err?.message || err);
      // Graceful fallback on any error
      return res.json([]);
    }
  });

  // Helper: check if user purchased the product
  const userPurchasedProduct = (userId: number, productId: number) => {
    try {
      const orders = db.prepare("SELECT items FROM orders WHERE user_id = ? AND LOWER(status) = 'completed'").all(userId) as any[];
      console.log(`Checking purchase for user ${userId}, product ${productId}. Found ${orders.length} completed orders.`);
      for (const o of orders) {
        try {
          const items = JSON.parse(o.items);
          if (Array.isArray(items)) {
            for (const it of items) {
              if (Number(it.id) === Number(productId) && Number(it.quantity) > 0) {
                console.log("Purchase confirmed.");
                return true;
              }
            }
          }
        } catch (e) {
          console.error("Error parsing order items:", e);
        }
      }
    } catch (e) {
      console.error("Error in userPurchasedProduct:", e);
    }
    console.log("Purchase NOT found.");
    return false;
  };

  // Create review (only if purchased)
  app.post("/api/reviews", authenticate, (req: any, res) => {
    console.log("POST /api/reviews body:", req.body);
    try {
      const { product_id, rating, comment } = req.body;
      if (!product_id || !rating || !comment) {
        return res.status(400).json({ error: "Missing fields" });
      }
      if (!userPurchasedProduct(req.user.id, Number(product_id))) {
        return res.status(403).json({ error: "Purchase required" });
      }
      const dateStr = new Date().toISOString().split("T")[0];
      const info = db.prepare(`
        INSERT INTO reviews (product_id, user_id, user_name, rating, comment, date)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(Number(product_id), req.user.id, req.user.name, Number(rating), String(comment), dateStr);
      console.log("Review inserted successfully, ID:", info.lastInsertRowid);
      res.json({ id: info.lastInsertRowid });
    } catch (err: any) {
      console.error("POST /api/reviews failed:", err?.message || err);
      // Return the actual error message for debugging
      res.status(500).json({ error: "Internal Server Error", details: err?.message });
    }
  });

  // Update own review
  app.put("/api/reviews/:id", authenticate, (req: any, res) => {
    try {
      const rev = db.prepare("SELECT * FROM reviews WHERE id = ?").get(req.params.id) as any;
      if (!rev) return res.status(404).json({ error: "Not found" });
      if (rev.user_id !== req.user.id) return res.status(403).json({ error: "Forbidden" });
      const { rating, comment } = req.body;
      db.prepare("UPDATE reviews SET rating = ?, comment = ? WHERE id = ?").run(Number(rating), String(comment), req.params.id);
      res.json({ success: true });
    } catch (err: any) {
      console.error("PUT /api/reviews/:id failed:", err?.message || err);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });

  // Delete own review
  app.delete("/api/reviews/:id", authenticate, (req: any, res) => {
    try {
      const rev = db.prepare("SELECT * FROM reviews WHERE id = ?").get(req.params.id) as any;
      if (!rev) return res.status(404).json({ error: "Not found" });
      if (rev.user_id !== req.user.id) return res.status(403).json({ error: "Forbidden" });
      db.prepare("DELETE FROM reviews WHERE id = ?").run(req.params.id);
      res.json({ success: true });
    } catch (err: any) {
      console.error("DELETE /api/reviews/:id failed:", err?.message || err);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });

  // Orders Delete
  app.delete("/api/admin/orders/:id", authenticate, isAdmin, (req, res) => {
    db.prepare("DELETE FROM orders WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Upload endpoint
  app.post("/api/admin/upload", authenticate, isAdmin, (req, res) => {
    upload.single("file")(req, res, (err) => {
      if (err) {
        console.error("Multer error:", err);
        return res.status(400).json({ error: err.message });
      }
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }
      console.log("File uploaded:", req.file.filename);
      // Ensure the URL is consistently relative and starts with /uploads/
      const fileUrl = `/uploads/${req.file.filename}`;
      console.log("Returning URL:", fileUrl);
      res.json({ fileUrl, imageUrl: fileUrl });
    });
  });

  // Serve static uploads
  app.use("/uploads", express.static(uploadsDir, {
    setHeaders: (res) => {
      res.set("Access-Control-Allow-Origin", "*");
    }
  }));

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }
  
  // Silence favicon 404s in dev if no icon is present
  app.get("/favicon.ico", (_req, res) => res.sendStatus(204));

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

console.log("Server file loaded");
startServer();
