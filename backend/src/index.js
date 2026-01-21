import express from 'express';
import cors from 'cors';
import { watches } from './data/watches.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/api/watches', (req, res) => {
  const { category, brand, inStock, minPrice, maxPrice } = req.query;
  
  let filteredWatches = [...watches];
  
  if (category) {
    filteredWatches = filteredWatches.filter(w => w.category === category);
  }
  
  if (brand) {
    filteredWatches = filteredWatches.filter(w => 
      w.brand.toLowerCase().includes(brand.toLowerCase())
    );
  }
  
  if (inStock !== undefined) {
    const stockFilter = inStock === 'true';
    filteredWatches = filteredWatches.filter(w => w.inStock === stockFilter);
  }
  
  if (minPrice) {
    filteredWatches = filteredWatches.filter(w => w.price >= Number(minPrice));
  }
  
  if (maxPrice) {
    filteredWatches = filteredWatches.filter(w => w.price <= Number(maxPrice));
  }
  
  res.json({
    ':type': 'showroom/components/watchlist',
    ':items': filteredWatches,
    ':itemsOrder': filteredWatches.map(w => w.id),
    total: filteredWatches.length
  });
});

app.get('/api/watches/:id', (req, res) => {
  const { id } = req.params;
  const watch = watches.find(w => w.id === id);
  
  if (!watch) {
    return res.status(404).json({
      error: 'Watch not found',
      ':type': 'showroom/components/error'
    });
  }
  
  res.json({
    ':type': 'showroom/components/watchdetail',
    ...watch
  });
});

app.get('/api/categories', (_req, res) => {
  const categories = [...new Set(watches.map(w => w.category))];
  res.json({
    ':type': 'showroom/components/categorylist',
    items: categories
  });
});

app.get('/api/brands', (_req, res) => {
  const brands = [...new Set(watches.map(w => w.brand))].sort();
  res.json({
    ':type': 'showroom/components/brandlist',
    items: brands
  });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║   🕐 Showroom Backend - Simulando AEM                    ║
║                                                          ║
║   Servidor corriendo en: http://localhost:${PORT}          ║
║                                                          ║
║   Endpoints disponibles:                                 ║
║   • GET /api/watches      - Lista de relojes             ║
║   • GET /api/watches/:id  - Detalle de un reloj          ║
║   • GET /api/categories   - Categorías disponibles       ║
║   • GET /api/brands       - Marcas disponibles           ║
║   • GET /api/health       - Health check                 ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
  `);
});

export default app;
