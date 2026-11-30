# Rangreej website

This project is a Next.js website for Rangreej hand-painted dupattas.

## Brand details already applied
- Brand: Rangreej
- Tagline: Rang Boly Andaz Mehky
- WhatsApp: +92 317 7587487
- Email: Rangreejofficial@gmail.com
- Instagram: @rangreejofficial
- TikTok: @rangreejofficial
- Delivery: all over Pakistan, 10–12 days
- Customization available
- Palette: light ivory/cream, blush, deep plum/maroon, and antique gold accents
- Supplied Rangreej logo and supplied Rangreej product/brand photos are included in `public/images`.

## Order options
1. Customers can add products to the bag, change quantities, and submit delivery details through website checkout.
2. Customers can open WhatsApp ordering from a product page or from checkout.
3. Custom dupatta enquiries remain separate from product orders.
4. No online payment gateway is enabled; the business confirms orders manually.

## Important before launch
The supplied original project did not include its public image folder or a database connection. Rangreej photos from the user's files have been added as site assets. Some catalogue names and PKR prices were already present in the supplied project; please verify every product name, price, fabric, availability, and product photo before accepting live orders.

Website pages and WhatsApp ordering can load without a database. To save website checkout orders, custom commissions and contact messages, configure a PostgreSQL database and set `DATABASE_URL` in Vercel Project Settings → Environment Variables. Then run the complete SQL file `drizzle/0001_init.sql` against that database. This creates the product, custom enquiry, contact and order tables needed by the website. Alternatively, generate and run Drizzle migrations after dependencies are installed and `DATABASE_URL` is configured.

Do not paste the database connection string into public chat or commit it to GitHub. Keep it only in Vercel environment variables and a private local `.env` file.

## Local setup
- Node.js 20.9 or newer
- `npm install`
- `npm run dev`
- `npm run typecheck`
- `npm run build`

A full production build has not been verified in this working environment because package installation could not complete. Run the checks above after dependencies are installed and before deployment.
