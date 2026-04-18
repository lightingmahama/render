const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

let artworks = [
  { id: 1, title: 'coloured cement work', price: 50, image: 'images/artwork1.jpg', available: true, bookedBy: null },
  { id: 2, title: 'flower vase', price: 50, image: 'images/artwork2.jpg', available: true, bookedBy: null },
  { id: 3, title: 'coffee table', price: 50, image: 'images/artwork3.jpg', available: true, bookedBy: null },
  { id: 4, title: 'beautifully coloured vase', price: 50, image: 'images/artwork4.jpg', available: true, bookedBy: null },
  { id: 5, title: 'cement swan', price: 50, image: 'images/artwork5.jpg', available: true, bookedBy: null },
  { id: 6, title: 'flower vase', price: 50, image: 'images/artwork6.jpg', available: true, bookedBy: null },
  { id: 7, title: 'Modern Concrete Sculpture', price: 100, image: 'images/artwork7.jpg', available: true, bookedBy: null },
  { id: 8, title: 'Minimalist Wooden Table', price: 50, image: 'https://images.unsplash.com/photo-1582582494700-7a0e4e7d1c35?auto=format&fit=crop&w=800&q=80' , available: true, bookedBy: null },
  { id: 9, title: 'Abstract Ceramic Vase', price: 50, image: 'https://images.unsplash.com/photo-1602524810092-b6e6c57b0d44?auto=format&fit=crop&w=800&q=80'  , available: true, bookedBy: null},
  { id: 10, title: 'Vintage Floral Pot', price: 50, image: 'https://images.unsplash.com/photo-1616627459539-9cdb2d3dfcc5?auto=format&fit=crop&w=800&q=80' , available: true, bookedBy: null },
  { id: 11, title: 'Stone Garden Swan', price: 50, image: 'https://images.unsplash.com/photo-1598300053653-c3b1c9f6e8d2?auto=format&fit=crop&w=800&q=80' , available: true, bookedBy: null },
  { id: 12, title: 'Contemporary Cement Bust', price: 50, image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80' , available: true, bookedBy: null },
  { id: 13, title: 'Nordic Side Table', price: 50, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80'  , available: true, bookedBy: null},
  { id: 14, title: 'Rustic Marbled Vase', price: 50, image: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=800&q=80' , available: true, bookedBy: null },
  { id: 15, title: 'Urban Geometric Art', price: 50, image: 'https://images.unsplash.com/photo-1549887534-1541e9326642?auto=format&fit=crop&w=800&q=80', available: true, bookedBy: null },
  { id: 16, title: 'Dried Flower Arrangement', price: 50, image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80' , available: true, bookedBy: null},
  { id: 17, title: 'Classic Marble Pedestal', price: 50, image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=800&q=80' , available: true, bookedBy: null},
  { id: 18, title: 'Boho Minimalist Print', price: 50, image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80', available: true, bookedBy: null },
  { id: 19, title: 'Sleek Black Coffee Table', price: 50, image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80' , available: true, bookedBy: null},
  { id: 20, title: 'Antique Porcelain Urn', price: 50, image: 'https://images.unsplash.com/photo-1578898887932-dce23a595ad4?auto=format&fit=crop&w=800&q=80', available: true, bookedBy: null },
  { id: 21, title: 'Hand-Carved Clay Head', price: 50, image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80' , available: true, bookedBy: null}
];


let bookings = [];

app.get('/api/artworks', (req, res) => {
  res.json(artworks);
});

app.get('/api/bookings', (req, res) => {
  res.json(bookings.sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt)));
});

app.post('/api/book', (req, res) => {
  const { id, user } = req.body;
  const item = artworks.find(x => x.id === id);

  if (!item) {
    return res.status(404).json({ message: 'Artwork not found' });
  }
  if (!item.available) {
    return res.status(400).json({ message: 'Artwork already booked by ' + item.bookedBy });
  }
  if (!user || !user.name || !user.email) {
    return res.status(400).json({ message: 'Customer name and email are required' });
  }

  item.available = false;
  item.bookedBy = user.name;

  // Store booking record
  bookings.push({
    id: item.id,
    title: item.title,
    price: item.price,
    customerName: user.name,
    customerEmail: user.email,
    customerPhone: user.phone || '',
    customerAddress: user.address || '',
    bookedAt: new Date().toISOString()
  });

  res.json({ success: true, item });
});

app.post('/api/unbook', (req, res) => {
  const { id } = req.body;
  const item = artworks.find(x => x.id === id);

  if (!item) {
    return res.status(404).json({ message: 'Artwork not found' });
  }

  item.available = true;
  item.bookedBy = null;

  // Remove booking record so notifications clear
  bookings = bookings.filter(b => b.id !== id);

  res.json({ success: true, item, bookings });
});

app.listen(port, () => {
  console.log(`Artwork booking API listening at http://localhost:${port}`);
});