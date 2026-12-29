# SS Carbon — Shri Shyam Corporation

Industrial B2B website demonstration for **Shri Shyam Corporation**, manufacturing **Recovered Carbon Black (rCB)** under the **SS Carbon** brand in Jaipur, Rajasthan, India.

## Routes

- `/` — Homepage (Hero, Company Introduction, 4-Grade Product Preview, 5-Sector Applications Showcase, Why SS Carbon, Quality & Grade Testing, Sustainability, Contact CTA)
- `/about` — Company profile & supplied packaging reference
- `/products` — Filterable catalogue (`All Products`, `PI`, `TR`, `CO (Coated)`, `Powder`, `Beads`)
- `/products/pi-powder` — SS Carbon – PI Powder
- `/products/pi-beads` — SS Carbon – PI Beads
- `/products/tr-powder` — SS Carbon – TR Powder
- `/products/tr-beads` — SS Carbon – TR Beads
- `/products/co-powder` — SS Carbon – CO Powder
- `/products/co-beads` — SS Carbon – CO Beads
- `/applications` — Industrial B2B target sectors
- `/quality` — Material testing parameters & grade data sheet enquiry
- `/sustainability` — Circular material recovery overview
- `/contact` — B2B enquiry form with validation & WhatsApp handoff (`+91 9829011870`)

## Development & Build

```bash
npm install
npm run dev
```

Production build:

```bash
npm run lint
npm run build
npm run start
```

## Environment Variables (Optional)

| Variable | Description | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL used for Open Graph metadata, `sitemap.xml`, and `robots.txt` | `https://sscarbon.co` |
