//  PRODUCT DATA 
const products = [
  // ── WOMEN — Evening Wear (1–12) ──
  { id: 1, name: 'Golden Sunset Gown', price: 3200, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'A flowing floor-length gown in rich golden fabric. Hand-stitched details with traditional beadwork.', image: 'https://images.pexels.com/photos/25907202/pexels-photo-25907202.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 2, name: 'Ankara Elegance Dress', price: 2850, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Bold blue Ankara print in a modern silhouette. Fitted bodice with a full, flowing skirt.', image: 'https://images.pexels.com/photos/34232728/pexels-photo-34232728.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },
  { id: 3, name: 'Heritage Print Gown', price: 1950, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Vibrant traditional print in a modern cut. Versatile for dinners, galas, and cultural events.', image: 'https://images.pexels.com/photos/20423009/pexels-photo-20423009.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 4, name: 'Pink Ankara Maxi', price: 3600, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Statement pink Ankara maxi dress. Hand-tailored with exquisite detailing — only 40 pieces worldwide.', image: 'https://images.pexels.com/photos/33939066/pexels-photo-33939066.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 5, name: 'Ruffled Black Gown', price: 4500, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Dramatic ruffled black gown. Floor-sweeping fabric with sculptural volume at the skirt.', image: 'https://images.pexels.com/photos/3986166/pexels-photo-3986166.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },
  { id: 6, name: 'Twilight Evening Gown', price: 3800, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Elegant evening gown designed for outdoor galas. Sheer overlay with a satin underdress.', image: 'https://images.pexels.com/photos/35581014/pexels-photo-35581014.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 7, name: 'Midnight Formal Dress', price: 2700, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Sleek black formal dress with clean lines. Perfect for cocktail parties and fine dining.', image: 'https://images.pexels.com/photos/28536971/pexels-photo-28536971.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 8, name: 'Red Cocktail Dress', price: 2400, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'A striking red cocktail dress that turns heads. Fitted silhouette with elegant detailing.', image: 'https://images.pexels.com/photos/16889286/pexels-photo-16889286.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 9, name: 'Scarlet Trail Gown', price: 5200, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Show-stopping red gown with flowing trail. Made for the woman who commands attention.', image: 'https://images.pexels.com/photos/15238827/pexels-photo-15238827.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },
  { id: 10, name: 'Jeweled Black Gown', price: 4800, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Luxurious black gown with crystal-encrusted neckline. Hand-placed stones on Italian crepe.', image: 'https://images.pexels.com/photos/34701350/pexels-photo-34701350.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 11, name: 'Amber Elegance Dress', price: 3100, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Warm orange dress that glows under evening light. Structured bodice with flowing skirt.', image: 'https://images.pexels.com/photos/13607660/pexels-photo-13607660.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 12, name: 'Studio Red Gown', price: 2900, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Classic red evening gown with a modern edge. Studio-fitted for a flawless drape every time.', image: 'https://images.pexels.com/photos/15289109/pexels-photo-15289109.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },

  // ── WOMEN — Everyday Luxe (13–22) ──
  { id: 13, name: 'Classic Wrap Dress', price: 1100, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'A graceful wrap dress perfect for any occasion. Light fabric with elegant draping.', image: 'https://images.pexels.com/photos/7702284/pexels-photo-7702284.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 14, name: 'Royal Print Set', price: 2200, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'A regal two-piece set in rich African print. Perfect for traditional ceremonies.', image: 'https://images.pexels.com/photos/32132064/pexels-photo-32132064.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 15, name: 'Patterned Midi Dress', price: 1350, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Midi-length dress with bold geometric patterns. Comfortable stretch fabric.', image: 'https://images.pexels.com/photos/20419138/pexels-photo-20419138.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 16, name: 'Elegant Grey Coat', price: 4100, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'A stunning oversized coat in soft grey. Premium fabric with a modern silhouette.', image: 'https://images.pexels.com/photos/20097984/pexels-photo-20097984.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 17, name: 'Lakeside Black Dress', price: 1800, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Effortless black dress for weekend outings. Light and breezy with a cinched waist.', image: 'https://images.pexels.com/photos/29476244/pexels-photo-29476244.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 18, name: 'Sunset Gown', price: 2600, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'A golden-hour inspired gown. Warm tones designed to catch the light beautifully.', image: 'https://images.pexels.com/photos/37296302/pexels-photo-37296302.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },
  { id: 19, name: 'Heritage Headwrap Dress', price: 890, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Complete outfit with matching headwrap. Vibrant print that tells a story — each piece is one of a kind.', image: 'https://images.pexels.com/photos/34249446/pexels-photo-34249446.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 20, name: 'Outdoor Ankara Set', price: 1450, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Relaxed Ankara two-piece for outdoor celebrations. Comfortable fit with premium fabric.', image: 'https://images.pexels.com/photos/28988331/pexels-photo-28988331.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 21, name: 'City Chic Outfit', price: 2400, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Smart-casual outfit perfect for the modern African woman. Tailored fit meets street style.', image: 'https://images.pexels.com/photos/1653217/pexels-photo-1653217.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 22, name: 'Luxury Fur Coat', price: 5500, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Faux fur coat with African-inspired accessories. Bold, warm, and unapologetically luxurious.', image: 'https://images.pexels.com/photos/7638962/pexels-photo-7638962.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },

  // ── MEN — Evening Wear (23–32) ──
  { id: 23, name: 'Royal Blue Suit', price: 3800, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'A stunning tailored suit in royal blue. Perfect for galas, weddings, and special occasions.', image: 'https://images.pexels.com/photos/32694817/pexels-photo-32694817.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 24, name: 'Shadow Portrait Suit', price: 2950, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Elegant dark suit with dramatic styling. Modern cut meets classic African tailoring.', image: 'https://images.pexels.com/photos/19542865/pexels-photo-19542865.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },
  { id: 25, name: 'Striped Traditional Set', price: 2400, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Classic striped traditional outfit. Hand-woven fabric with intricate patterns.', image: 'https://images.pexels.com/photos/29824682/pexels-photo-29824682.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 26, name: 'Heritage Agbada', price: 4200, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Full traditional Agbada set with elaborate embroidery. A statement piece for any celebration.', image: 'https://images.pexels.com/photos/30729642/pexels-photo-30729642.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 27, name: 'Power Blue Suit', price: 3200, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Sharp tailored suit for the modern professional. Confidence in every stitch.', image: 'https://images.pexels.com/photos/32694799/pexels-photo-32694799.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 28, name: 'Senator Style Set', price: 1800, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Classic Nigerian Senator style. Clean lines with premium African fabric.', image: 'https://images.pexels.com/photos/6109561/pexels-photo-6109561.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 29, name: 'Smiling Kaftan', price: 1500, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Comfortable yet elegant kaftan. Perfect for casual Fridays or weekend gatherings.', image: 'https://images.pexels.com/photos/32699485/pexels-photo-32699485.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 30, name: "Traveller's Ensemble", price: 2600, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Smart-casual traditional wear. Designed for the man on the move.', image: 'https://images.pexels.com/photos/27898182/pexels-photo-27898182.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },
  { id: 31, name: 'Floral Patterned Shirt', price: 950, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Bold floral patterned shirt for the modern gentleman. Stand out at any summer event.', image: 'https://images.pexels.com/photos/10040783/pexels-photo-10040783.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 32, name: 'Cobalt Walk Suit', price: 3400, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Cobalt blue suit with a relaxed fit. Designed for the man who values both style and comfort.', image: 'https://images.pexels.com/photos/5675654/pexels-photo-5675654.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },

  // ── MEN — Everyday Luxe (33–42) ──
  { id: 33, name: 'Leather Lounge Set', price: 1600, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Relaxed streetwear set with leather accents. Effortless style for any occasion.', image: 'https://images.pexels.com/photos/5592272/pexels-photo-5592272.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 34, name: 'Urban Patterned Shirt', price: 1200, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Patterned shirt with urban flair. African print meets modern street style.', image: 'https://images.pexels.com/photos/4091879/pexels-photo-4091879.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 35, name: 'Midnight Button-Up', price: 1100, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Sleek black button-up shirt for versatile styling. Works day or night.', image: 'https://images.pexels.com/photos/5447324/pexels-photo-5447324.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 36, name: 'Autumn Jacket', price: 2200, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Stylish black jacket for cooler weather. Premium materials with a modern silhouette.', image: 'https://images.pexels.com/photos/11942948/pexels-photo-11942948.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },
  { id: 37, name: 'Striped Resort Jacket', price: 1350, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Relaxed striped jacket with bucket hat styling. Perfect for resort and holiday wear.', image: 'https://images.pexels.com/photos/5447799/pexels-photo-5447799.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 38, name: 'Hoodie Streetwear Set', price: 980, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Premium hoodie and jogger set. Elevated streetwear with quality stitching.', image: 'https://images.pexels.com/photos/5592271/pexels-photo-5592271.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 39, name: 'Casual Cool Set', price: 1050, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Relaxed everyday set with clean lines. Comfort-first design that still looks sharp.', image: 'https://images.pexels.com/photos/5592269/pexels-photo-5592269.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 40, name: 'Blue Wall Denim', price: 1450, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Denim jacket with beanie styling. Modern casual wear with African street edge.', image: 'https://images.pexels.com/photos/4802772/pexels-photo-4802772.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 41, name: 'Red Power Coat', price: 2750, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'A striking red coat that commands attention. Structured shoulders, cinched waist.', image: 'https://images.pexels.com/photos/1996010/pexels-photo-1996010.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 42, name: 'Nigerian Traditional Wear', price: 1900, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Elegant traditional wear perfect for cultural events and weekday styling.', image: 'https://images.pexels.com/photos/34249446/pexels-photo-34249446.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },

  // ── ACCESSORIES (43–58) ──
  { id: 43, name: 'Artisan Leather Tote', price: 950, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Hand-stitched leather tote bag made from premium African hide. Spacious interior with brass hardware.', image: 'https://images.pexels.com/photos/8502484/pexels-photo-8502484.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 44, name: 'Ankara Print Clutch', price: 420, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Vibrant Ankara print clutch with gold-tone clasp. The perfect statement piece for any evening.', image: 'https://images.pexels.com/photos/16117896/pexels-photo-16117896.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 45, name: 'Midnight Handbag', price: 780, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Sleek structured handbag in deep black leather. Elegant gold rings and adjustable strap.', image: 'https://images.pexels.com/photos/29258156/pexels-photo-29258156.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },
  { id: 46, name: 'Heritage Crossbody', price: 650, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Compact crossbody bag with traditional embossed patterns. Perfect for everyday luxury.', image: 'https://images.pexels.com/photos/2813528/pexels-photo-2813528.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 47, name: 'Market Leather Satchel', price: 1100, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Inspired by artisan market leather work. Hand-dyed with natural tannins and brass buckles.', image: 'https://images.pexels.com/photos/33678524/pexels-photo-33678524.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 48, name: 'Duo Tone Collection', price: 890, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Set of two complementary leather bags. One structured, one soft — versatility meets craftsmanship.', image: 'https://images.pexels.com/photos/22434775/pexels-photo-22434775.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 49, name: 'Statement Duo Bag', price: 720, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Bold two-tone handbag with structured frame. Red and black colour-blocking for maximum impact.', image: 'https://images.pexels.com/photos/7953286/pexels-photo-7953286.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 50, name: 'Cream Charm Bag', price: 560, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Soft cream leather bag with playful charm detail. Lightweight and perfect for day-to-evening.', image: 'https://images.pexels.com/photos/36365230/pexels-photo-36365230.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 51, name: 'Bridal Heels & Watch Set', price: 1800, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Sparkling jeweled heels paired with a luxury watch. Made for the bride who wants it all.', image: 'https://images.pexels.com/photos/30576968/pexels-photo-30576968.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },
  { id: 52, name: 'Gentleman\'s Essential Set', price: 1200, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Classic watch, belt, and shoe ensemble. Everything a modern gentleman needs in one set.', image: 'https://images.pexels.com/photos/11263089/pexels-photo-11263089.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 53, name: 'Gold Statement Heels', price: 980, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Hand-crafted gold heels with crystal embellishment. A statement piece for special occasions.', image: 'https://images.pexels.com/photos/12687623/pexels-photo-12687623.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 54, name: 'Classic Leather Set', price: 850, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Brown leather shoes with matching belt and watch. Timeless essentials for the well-dressed man.', image: 'https://images.pexels.com/photos/11263067/pexels-photo-11263067.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 55, name: 'Noir Stiletto Heels', price: 750, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Elegant black stiletto heels captured in timeless monochrome. Power dressing from the ground up.', image: 'https://images.pexels.com/photos/7099160/pexels-photo-7099160.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 56, name: 'Emerald Gemstone Heels', price: 1350, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Green heels with hand-set gemstone detailing. A luxury statement for the bold dresser.', image: 'https://images.pexels.com/photos/14966149/pexels-photo-14966149.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 57, name: 'Leopard Print Sandals', price: 680, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Wild leopard print heeled sandals. African-inspired animal print meets Italian design.', image: 'https://images.pexels.com/photos/31450987/pexels-photo-31450987.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 58, name: 'Brown Moccasin Set', price: 620, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Soft leather moccasins with matching watch. Comfort-forward styling for the relaxed gentleman.', image: 'https://images.pexels.com/photos/17286648/pexels-photo-17286648.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },

  // ── MORE WOMEN (59–68) ──
  { id: 59, name: 'Vibrant Ankara Wrap', price: 1250, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Colourful Ankara wrap dress with modern draping. A celebration of African textiles.', image: 'https://images.pexels.com/photos/7616577/pexels-photo-7616577.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 60, name: 'Traditional Elegance', price: 2100, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Elegant traditional attire with modern tailoring. Rich fabric with intricate embroidery.', image: 'https://images.pexels.com/photos/9511820/pexels-photo-9511820.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 61, name: 'Blue Ankara Outdoor', price: 1650, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Stylish Ankara dress for outdoor events. Bold pattern with a flattering cut.', image: 'https://images.pexels.com/photos/14577494/pexels-photo-14577494.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 62, name: 'Abuja Street Style', price: 1400, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Modern street style inspired by the fashion-forward women of Abuja. Bold and confident.', image: 'https://images.pexels.com/photos/16237651/pexels-photo-16237651.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },
  { id: 63, name: 'Rose Gold Maxi', price: 2800, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Shimmering rose-gold maxi dress. Luxurious fabric that catches every ray of light.', image: 'https://images.pexels.com/photos/30492651/pexels-photo-30492651.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 64, name: 'Elegant Blue Gown', price: 3500, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Stunning blue gown with a sculpted silhouette. Perfect for award nights and grand events.', image: 'https://images.pexels.com/photos/13153053/pexels-photo-13153053.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 65, name: 'Red Cape Coat', price: 3900, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Dramatic red cape coat that turns every sidewalk into a runway. Premium wool blend.', image: 'https://images.pexels.com/photos/14688987/pexels-photo-14688987.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },
  { id: 66, name: 'Couple Co-ord Set', price: 2200, category: 'women', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Matching couple-ready outfit in cool tones. Modern fashion for the style-conscious pair.', image: 'https://images.pexels.com/photos/7779233/pexels-photo-7779233.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 67, name: 'Black Runway Dress', price: 1750, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Runway-worthy black dress with braided hair styling included in the lookbook.', image: 'https://images.pexels.com/photos/9509661/pexels-photo-9509661.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 68, name: 'Wedding Guest Special', price: 3200, category: 'women', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Elegant wedding guest ensemble with bridal-worthy accessories. Stand out at every celebration.', image: 'https://images.pexels.com/photos/34542607/pexels-photo-34542607.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },

  // ── MORE MEN (69–80) ──
  { id: 69, name: 'Heritage Cap Ensemble', price: 1650, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Traditional outfit with matching cap. Smart-casual styling for the cultured gentleman.', image: 'https://images.pexels.com/photos/27898182/pexels-photo-27898182.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 70, name: 'Formal Black Jacket', price: 2100, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Premium black jacket with satin lapels. A refined choice for formal occasions.', image: 'https://images.pexels.com/photos/5447324/pexels-photo-5447324.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 71, name: 'Vintage Denim Set', price: 890, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Vintage-wash denim with modern tailoring. Weekend wear that never goes out of style.', image: 'https://images.pexels.com/photos/4802772/pexels-photo-4802772.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 72, name: 'Gold Kaftan Deluxe', price: 2800, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Deluxe gold kaftan with hand-embroidered details. For celebrations that deserve the finest.', image: 'https://images.pexels.com/photos/32699485/pexels-photo-32699485.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },
  { id: 73, name: 'Classic Navy Suit', price: 3600, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Timeless navy suit with modern proportions. The backbone of any gentleman\'s wardrobe.', image: 'https://images.pexels.com/photos/32694817/pexels-photo-32694817.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 74, name: 'Ivory Senator Set', price: 2000, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Clean ivory Senator outfit with subtle texture. Effortless elegance for any setting.', image: 'https://images.pexels.com/photos/6109561/pexels-photo-6109561.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 75, name: 'Outdoor Streetwear', price: 780, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Casual outdoor streetwear for the modern man. Comfort meets confident styling.', image: 'https://images.pexels.com/photos/5592272/pexels-photo-5592272.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 76, name: 'Festival Agbada', price: 4500, category: 'men', collection: 'evening', collectionLabel: 'Evening Wear', description: 'Grand festival Agbada with flowing layers. Embroidered with gold thread and cultural motifs.', image: 'https://images.pexels.com/photos/30729642/pexels-photo-30729642.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'new' },
  { id: 77, name: 'Watch & Belt Combo', price: 680, category: 'accessories', collection: 'accessories', collectionLabel: 'Accessories', description: 'Curated watch and belt combo in black and gold. The finishing touch for any outfit.', image: 'https://images.pexels.com/photos/19480875/pexels-photo-19480875.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 78, name: 'Striped Urban Shirt', price: 1100, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Urban striped shirt with relaxed fit. African-inspired patterns in a modern silhouette.', image: 'https://images.pexels.com/photos/4091879/pexels-photo-4091879.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 79, name: 'Autumn Stroll Jacket', price: 2400, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Premium jacket for autumn walks. Rich textures with African-inspired lining.', image: 'https://images.pexels.com/photos/11942948/pexels-photo-11942948.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600' },
  { id: 80, name: 'Resort Bucket Set', price: 1300, category: 'men', collection: 'everyday', collectionLabel: 'Everyday Luxe', description: 'Full resort wear set with matching bucket hat. Holiday-ready styling with African flair.', image: 'https://images.pexels.com/photos/5447799/pexels-photo-5447799.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600', badge: 'limited' },
];

//  PAGINATION STATE 
let currentPage = 1;
const ITEMS_PER_PAGE = 16;

//  STORAGE 
function getCart() {
  const c = localStorage.getItem('swayCart');
  return c ? JSON.parse(c) : [];
}

function saveCart(cart) {
  localStorage.setItem('swayCart', JSON.stringify(cart));
}

function getPromoApplied() {
  return localStorage.getItem('swayPromo') === 'true';
}

function setPromoApplied(v) {
  localStorage.setItem('swayPromo', v ? 'true' : 'false');
}

function getWishlist() {
  const w = localStorage.getItem('swayWishlist');
  return w ? JSON.parse(w) : [];
}

function saveWishlist(wishlist) {
  localStorage.setItem('swayWishlist', JSON.stringify(wishlist));
}

function toggleWishlist(productId, event) {
  event.stopPropagation();

  let wishlist = getWishlist();
  const index = wishlist.indexOf(productId);

  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(productId);
  }

  saveWishlist(wishlist);
  updateCartCount();

  const card = document.querySelector(`.product-card[data-id="${productId}"]`);
  if (card) {
    const h = card.querySelector('.wishlist-heart');
    if (h) {
      h.classList.toggle('active', index === -1);
    }
  }
}

//  CURSOR 
function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');

  if (!cursor || !ring) {
    return;
  }

  let mx = 0;
  let my = 0;
  let rx = 0;
  let ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
  });

  (function a() {
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(a);
  })();
}

function setupCursorHover() {
  const ring = document.getElementById('cursorRing');

  if (!ring) {
    return;
  }

  document.querySelectorAll('a,button,.product-card,.filter-tab,.view-btn,.rec-item,.page-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.transform = 'translate(-50%,-50%) scale(1.8)';
      ring.style.opacity = '0.35';
    });

    el.addEventListener('mouseleave', () => {
      ring.style.transform = 'translate(-50%,-50%) scale(1)';
      ring.style.opacity = '0.6';
    });
  });
}

//  NAV / COUNTS / MARQUEE / REVEAL 
function initNavScroll() {
  const n = document.getElementById('mainNav');

  if (!n) {
    return;
  }

  window.addEventListener('scroll', () => {
    n.classList.toggle('scrolled', window.scrollY > 60);
  });
}

function updateCartCount() {
  const cart = getCart();
  const wishlist = getWishlist();
  const ct = cart.reduce((s, i) => s + i.quantity, 0);
  const wt = wishlist.length;

  const hc = document.getElementById('headerCartCount');
  const nc = document.getElementById('navCartCount');
  const nw = document.getElementById('navWishlistCount');

  if (hc) {
    hc.textContent = ct;
  }

  if (nc) {
    nc.textContent = ct;
    nc.style.display = ct > 0 ? 'inline-flex' : 'none';
  }

  if (nw) {
    nw.textContent = wt;
    nw.style.display = wt > 0 ? 'inline-flex' : 'none';
  }

  updateNavCounters();
}
function initMarquee() {
  const t = document.getElementById('marqueeTrack');

  if (!t) {
    return;
  }

  const items = [
    'New Season',
    'SS 2026',
    'Sway Luxury',
    'Free Shipping',
    "Women's Wear",
    "Men's Wear",
    'Accessories',
    'Evening Wear',
    'Everyday Luxe',
    'Handmade'
  ];

  const h = items
    .map(i => `<span class="marquee-item">${i}</span><span class="marquee-item marquee-dot">·</span>`)
    .join('');

  t.innerHTML = h + h;
}

function initRevealAnimations() {
  const obs = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

//  FILTERED PRODUCTS 
function getFilteredProducts() {
  const tab = document.querySelector('.filter-tab.active');
  const sel = document.getElementById('sortSelect');

  const filter = tab ? tab.dataset.filter : 'all';
  const sort = sel ? sel.value : 'featured';

  let f = filter === 'all'
    ? [...products]
    : products.filter(p => p.category === filter || p.collection === filter);

  switch (sort) {
    case 'low':
      f.sort((a, b) => a.price - b.price);
      break;
    case 'high':
      f.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      f.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));
      break;
  }

  return f;
}

//  RENDER PRODUCTS 
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const rc = document.getElementById('resultCount');

  if (!grid || !rc) {
    return;
  }

  const filtered = getFilteredProducts();
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  if (currentPage > totalPages) {
    currentPage = totalPages || 1;
  }

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = filtered.slice(start, start + ITEMS_PER_PAGE);

  rc.textContent = filtered.length;

  grid.innerHTML = pageItems.map((p, idx) => `
    <div class="product-card" style="animation-delay:${idx * 0.05}s" data-id="${p.id}">
      <div class="product-art">
        <img src="${p.image}" alt="${p.name}" loading="lazy"/>
        ${p.badge ? `
          <span class="product-badge badge-${p.badge}">
            ${p.badge === 'new' ? 'New' : p.badge === 'limited' ? 'Limited' : 'Sold Out'}
          </span>
        ` : ''}
        <button
          class="wishlist-heart ${getWishlist().includes(p.id) ? 'active' : ''}"
          onclick="toggleWishlist(${p.id},event)"
          title="${getWishlist().includes(p.id) ? 'Remove from wishlist' : 'Add to wishlist'}"
        >
          <svg viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
          </svg>
        </button>
        <div class="product-actions">
          <button
            class="btn-add-cart"
            onclick="addToCart(${p.id},event)"
            ${p.badge === 'sold' ? 'disabled' : ''}
          >
            ${p.badge === 'sold' ? 'Sold Out' : 'Add to Cart'}
          </button>
        </div>
      </div>
      <div class="product-body">
        <div class="product-collection">${p.collectionLabel}</div>
        <div class="product-meta">
          <div class="product-name">${p.name}</div>
          <div class="product-price">$${p.price.toLocaleString()}</div>
        </div>
        <p class="product-desc">${p.description}</p>
      </div>
    </div>
  `).join('');

  renderPagination(filtered.length, totalPages);
  setupCursorHover();
}

//  PAGINATION 
function renderPagination(totalItems, totalPages) {
  let el = document.getElementById('pagination');

  if (!el) {
    el = document.createElement('div');
    el.id = 'pagination';
    el.className = 'pagination';
    const s = document.querySelector('.products-section');
    if (s) {
      s.appendChild(el);
    }
  }

  if (totalPages <= 1) {
    el.innerHTML = '';
    return;
  }

  let h = '';

  h += `
    <button
      class="page-btn ${currentPage === 1 ? 'disabled' : ''}"
      onclick="goToPage(${currentPage - 1})"
      ${currentPage === 1 ? 'disabled' : ''}
    >
      <svg viewBox="0 0 16 16">
        <path d="M10 3l-5 5 5 5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
  `;

  const mx = 5;
  let sp = Math.max(1, currentPage - Math.floor(mx / 2));
  let ep = Math.min(totalPages, sp + mx - 1);

  if (ep - sp < mx - 1) {
    sp = Math.max(1, ep - mx + 1);
  }

  if (sp > 1) {
    h += `<button class="page-btn" onclick="goToPage(1)">1</button>`;
    if (sp > 2) {
      h += `<span class="page-ellipsis">…</span>`;
    }
  }

  for (let i = sp; i <= ep; i++) {
    h += `
      <button
        class="page-btn ${i === currentPage ? 'active' : ''}"
        onclick="goToPage(${i})"
      >
        ${i}
      </button>
    `;
  }

  if (ep < totalPages) {
    if (ep < totalPages - 1) {
      h += `<span class="page-ellipsis">…</span>`;
    }
    h += `
      <button class="page-btn" onclick="goToPage(${totalPages})">
        ${totalPages}
      </button>
    `;
  }

  h += `
    <button
      class="page-btn ${currentPage === totalPages ? 'disabled' : ''}"
      onclick="goToPage(${currentPage + 1})"
      ${currentPage === totalPages ? 'disabled' : ''}
    >
      <svg viewBox="0 0 16 16">
        <path d="M6 3l5 5-5 5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
  `;

  const s = (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const e = Math.min(currentPage * ITEMS_PER_PAGE, totalItems);

  h += `
    <div class="page-info">
      Showing ${s}–${e} of ${totalItems}
    </div>
  `;

  el.innerHTML = h;
}

function goToPage(page) {
  const f = getFilteredProducts();
  const tp = Math.ceil(f.length / ITEMS_PER_PAGE);

  if (page < 1 || page > tp) {
    return;
  }

  currentPage = page;
  renderProducts();

  const s = document.querySelector('.products-section');
  if (s) {
    s.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

//  FILTERS & VIEW 
function initFilters() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentPage = 1;
      renderProducts();
    });
  });

  const s = document.getElementById('sortSelect');
  if (s) {
    s.addEventListener('change', () => {
      currentPage = 1;
      renderProducts();
    });
  }
}

function initViewToggle() {
  const g = document.getElementById('gridViewBtn');
  const l = document.getElementById('listViewBtn');
  const p = document.getElementById('productGrid');

  if (!g || !l || !p) {
    return;
  }

  g.addEventListener('click', () => {
    p.classList.remove('list-view');
    g.classList.add('active');
    l.classList.remove('active');
  });

  l.addEventListener('click', () => {
    p.classList.add('list-view');
    l.classList.add('active');
    g.classList.remove('active');
  });
}

//  CART 
function addToCart(productId, event) {
  event.stopPropagation();

  const product = products.find(p => p.id === productId);
  if (!product || product.badge === 'sold') {
    return;
  }

  let cart = getCart();
  const existing = cart.find(i => i.productId === productId);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ productId, quantity: 1, color: 'Default' });
  }

  saveCart(cart);
  updateCartCount();

  const btn = event.target;
  btn.classList.add('added');
  btn.textContent = '✓ Added!';

  setTimeout(() => {
    btn.classList.remove('added');
    btn.textContent = 'Add to Cart';
  }, 1500);
}

function removeFromCart(pid) {
  saveCart(getCart().filter(i => i.productId !== pid));
  updateCartCount();
  renderCart();
}

function updateQuantity(pid, delta) {
  let c = getCart();
  const i = c.find(x => x.productId === pid);

  if (i) {
    i.quantity += delta;
    if (i.quantity <= 0) {
      c = c.filter(x => x.productId !== pid);
    }
  }

  saveCart(c);
  updateCartCount();
  renderCart();
}

function clearCart() {
  saveCart([]);
  setPromoApplied(false);
  updateCartCount();
  renderCart();
}

//  RENDER CART 
function renderCart() {
  const content = document.getElementById('cartContent');
  const heroText = document.getElementById('cartHeroText');

  if (!content) {
    return;
  }

  const cart = getCart();
  const promo = getPromoApplied();

  const items = cart
    .map(i => {
      const p = products.find(x => x.id === i.productId);
      return p ? { ...i, product: p } : null;
    })
    .filter(Boolean);

  const ti = items.reduce((s, i) => s + i.quantity, 0);
  const sub = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const ship = sub >= 5000 ? 0 : 350;
  const disc = promo ? Math.round(sub * 0.1) : 0;
  const tot = sub - disc + ship;

  if (heroText) {
    heroText.textContent =
      items.length === 0
        ? 'Your cart is empty. Browse our collections to find something you love.'
        : `You have ${ti} item${ti > 1 ? 's' : ''} in your cart.`;
  }

  if (items.length === 0) {
    content.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="9" cy="21" r="1"/>
          <circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
        </svg>
        <h2>Your cart is empty</h2>
        <p>Discover our collections and find your next favourite piece.</p>
        <a href="shop.html" class="btn-primary">Continue Shopping</a>
      </div>
    `;
    return;
  }

  content.innerHTML = `
    <div class="cart-layout">
      <div>
        <div class="cart-header">
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Total</span>
          <span></span>
        </div>
        ${items
          .map(
            i => `
            <div class="cart-item">
              <div class="cart-item-info">
                <div class="cart-item-image">
                  <img src="${i.product.image}" alt="${i.product.name}"/>
                </div>
                <div class="cart-item-details">
                  <div class="cart-item-collection">${i.product.collectionLabel}</div>
                  <div class="cart-item-name">${i.product.name}</div>
                </div>
              </div>
              <div class="cart-item-price">$${i.product.price.toLocaleString()}</div>
              <div class="quantity-control">
                <button class="quantity-btn" onclick="updateQuantity(${i.product.id},-1)">−</button>
                <div class="quantity-value">${i.quantity}</div>
                <button class="quantity-btn" onclick="updateQuantity(${i.product.id},1)">+</button>
              </div>
              <div class="cart-item-total">$${(i.product.price * i.quantity).toLocaleString()}</div>
              <button class="remove-btn" onclick="removeFromCart(${i.product.id})">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="1.5">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          `
          )
          .join('')}
        <div class="cart-actions">
          <a href="index.html" class="btn-secondary">← Continue Shopping</a>
          <button class="btn-secondary" onclick="clearCart()">Clear Cart</button>
        </div>
      </div>
      <div>
        <div class="order-summary">
          <h3>Order Summary</h3>
          <div class="promo-section">
            <label>Promo Code</label>
            <div class="promo-row">
              <input type="text" class="promo-input" id="promoInput" placeholder="Enter code" />
              <button class="promo-btn" onclick="applyPromo()">Apply</button>
            </div>
            <div class="promo-message ${promo ? 'success' : ''}" id="promoMessage">
              ${promo ? '✓ Code SWAY10 applied — 10% off!' : ''}
            </div>
            <div class="promo-hint">Try: SWAY10</div>
          </div>
          <div class="summary-rows">
            <div class="summary-row">
              <span>Subtotal</span>
              <span>$${sub.toLocaleString()}</span>
            </div>
            ${promo ? `
              <div class="summary-row discount">
                <span>Discount (10%)</span>
                <span>-$${disc.toLocaleString()}</span>
              </div>
            ` : ''}
            <div class="summary-row ${ship === 0 ? 'free' : ''}">
              <span>Shipping</span>
              <span>${ship === 0 ? 'Free' : '$' + ship}</span>
            </div>
            ${ship === 0 ? `
              <div class="summary-row shipping-note">
                <span>✓ Free shipping on orders over $5,000</span>
              </div>
            ` : ''}
          </div>
          <div class="summary-total">
            <span>Total</span>
            <span>$${tot.toLocaleString()}</span>
          </div>
          <button class="checkout-btn" onclick="showCheckoutMessage()">
            Proceed to Checkout
          </button>
          <div class="checkout-message" id="checkoutMessage" style="display:none;">
            <p>✨ Thank you for your interest!</p>
            <span>
              Checkout coming soon. Contact us at
              <a href="mailto:hello@swayluxury.com">hello@swayluxury.com</a>
            </span>
          </div>
          <div class="trust-signals">
            <div class="trust-item">
              <span>🔒</span>
              <span>Secure 256-bit SSL checkout</span>
            </div>
            <div class="trust-item">
              <span>🚚</span>
              <span>Free shipping on orders over $5,000</span>
            </div>
            <div class="trust-item">
              <span>↩️</span>
              <span>30-day return policy</span>
            </div>
            <div class="trust-item">
              <span>✋</span>
              <span>Handmade with premium fabrics</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  setupCursorHover();
}

function applyPromo() {
  const i = document.getElementById('promoInput');
  const m = document.getElementById('promoMessage');

  if (i && i.value.trim().toUpperCase() === 'SWAY10') {
    setPromoApplied(true);
    renderCart();
  } else if (m) {
    m.textContent = 'Invalid promo code';
    m.classList.remove('success');
  }
}

function showCheckoutMessage() {
  window.location.href = 'checkout.html';
}

//  NAV ICON COUNTERS 
function updateNavCounters() {
  const cart = JSON.parse(localStorage.getItem('swayCart') || '[]');
  const wishlist = JSON.parse(localStorage.getItem('swayWishlist') || '[]');
  const cartTotal = cart.reduce((s, i) => s + i.quantity, 0);

  const cartBadge = document.getElementById('cartBadge');
  if (cartBadge) {
    cartBadge.textContent = cartTotal;
    cartBadge.classList.toggle('show', cartTotal > 0);
  }

  const wishlistBadge = document.getElementById('wishlistBadge');
  if (wishlistBadge) {
    wishlistBadge.textContent = wishlist.length;
    wishlistBadge.classList.toggle('show', wishlist.length > 0);
  }
}

//  INIT 
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initNavScroll();
  updateCartCount();
  updateNavCounters();
  initRevealAnimations();

  if (document.getElementById('productGrid')) {
    initMarquee();
    initFilters();
    initViewToggle();
    renderProducts();
  }

  if (document.getElementById('cartContent')) {
    renderCart();
  }
});
