# IPCMP Website

A professional, production-ready music academy website built with React, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first design that works flawlessly on all devices
- **Modern UI/UX**: Clean, professional design with smooth animations and transitions
- **Google Sheets Integration**: Contact form automatically sends leads to Google Sheets
- **SEO Optimized**: Structured data markup, semantic HTML, and optimized meta tags
- **Accessible**: WCAG 2.1 AA compliant with keyboard navigation and screen reader support
- **Performance Optimized**: Fast load times and Core Web Vitals compliance

## Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Navigation header with responsive menu
│   ├── Footer.tsx          # Site footer with links and contact info
│   └── ContactForm.tsx     # Contact form with validation and Google Sheets integration
├── pages/
│   ├── Home.tsx            # Homepage with hero, features, and alumni showcase
│   ├── About.tsx           # About page with faculty and academy features
│   ├── Courses.tsx         # Programs page with pricing and curriculum details
│   └── Contact.tsx         # Contact page with form, map, and contact information
├── data/
│   └── content.json        # Centralized content management
├── App.tsx                 # Main app component with routing
├── index.css               # Global styles and custom animations
└── main.tsx                # Application entry point
```

## Setup Instructions

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Google Sheets Integration Setup

The contact form is configured to send submissions to Google Sheets. Follow these steps to set up your own spreadsheet:

### Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com) and create a new spreadsheet
2. Name it "Music Academy Leads" or similar
3. Add the following column headers in row 1:
   - Timestamp
   - Full Name
   - Phone
   - Email
   - Instrument
   - Message
   - Source

### Step 2: Create Google Apps Script

1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code and paste the following:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp,
      data.fullName,
      data.phone,
      data.email,
      data.instrument,
      data.message,
      data.source
    ]);

    return ContentService.createTextOutput(JSON.stringify({
      status: 'success'
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Click **Deploy** → **New deployment**
4. Select type: **Web app**
5. Configure:
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy**
7. Copy the **Web app URL** (it will look like: `https://script.google.com/macros/s/.../exec`)

### Step 3: Update the Website

1. Open `src/components/ContactForm.tsx`
2. Find line 58 where the Google Apps Script URL is defined
3. Replace the placeholder URL with your actual Web app URL:

```typescript
const response = await fetch(
  'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE',
  {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({...})
  }
);
```

### Step 4: Test the Form

1. Submit a test form on your website
2. Check your Google Sheet to confirm the data appears
3. Note: Due to `no-cors` mode, you won't see the response in the browser, but submissions will be recorded

## Content Management

All website content is centralized in `src/data/content.json`. To update content:

### Updating Text Content

1. Open `src/data/content.json`
2. Modify any text fields (names, descriptions, prices, etc.)
3. Save the file - changes will appear immediately in development mode

### Image Guidelines

Images are referenced in the content.json file but use placeholder icons by default. To add real images:

1. Create a `public/images` directory structure:
   ```
   public/
   └── images/
       ├── alumni/
       ├── faculty/
       └── master-teacher.jpg
   ```

2. Add images following these specifications:
   - **Alumni/Faculty photos**: 800x800px, JPEG or WebP, <200KB
   - **Master teacher photo**: 1200x1200px, JPEG or WebP, <300KB
   - Use descriptive filenames (e.g., `sarah-chen.jpg`)

3. Update the image paths in `content.json`:
   ```json
   "image": "/images/alumni/sarah-chen.jpg"
   ```

### Updating Contact Information

Edit the `academy.contact` section in `content.json`:

```json
"contact": {
  "phone": "YOUR_PHONE_NUMBER",
  "email": "YOUR_EMAIL",
  "address": "YOUR_ADDRESS",
  "hours": "YOUR_HOURS",
  "mapEmbed": "YOUR_GOOGLE_MAPS_EMBED_URL"
}
```

To get a Google Maps embed URL:
1. Go to [Google Maps](https://maps.google.com)
2. Search for your address
3. Click **Share** → **Embed a map**
4. Copy the URL from the iframe src attribute

## Customization

### Colors

The website uses a professional color scheme:
- **Primary**: Yellow (`#facc15`) for accents and CTAs
- **Text**: Charcoal shades (`#1f1f1f` to `#858585`)
- **Background**: White (`#ffffff`) and light gray (`#f9fafb`)

To change colors, update the Tailwind classes in components or modify `tailwind.config.js`.

### Typography

The site uses the Inter font from Google Fonts. To change:

1. Update the Google Fonts import in `src/index.css`
2. Modify the font-family in the CSS

### Animation Timing

Animation speeds can be adjusted in `src/index.css`:
- Search for `@keyframes` definitions
- Modify duration values (currently 0.3s-0.7s)

## Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Deploy to Hosting

The built website can be deployed to any static hosting service:

- **Netlify**: Drag and drop the `dist` folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Use the gh-pages package
- **Any web host**: Upload contents of `dist` folder via FTP

### Environment Considerations

- Ensure your Google Apps Script URL is updated before deployment
- Test the contact form after deployment
- Verify all links and images load correctly
- Test responsive design on multiple devices

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Targets

The website is optimized to meet these Core Web Vitals:
- **First Contentful Paint (FCP)**: <1.5s
- **Largest Contentful Paint (LCP)**: <2.5s
- **Cumulative Layout Shift (CLS)**: <0.1
- **First Input Delay (FID)**: <100ms

## Accessibility

The website meets WCAG 2.1 AA standards:
- Semantic HTML structure
- Proper heading hierarchy
- Keyboard navigation support
- ARIA labels where needed
- Sufficient color contrast ratios
- Focus indicators on interactive elements
- Screen reader compatibility

## Maintenance

### Regular Updates

- Update npm packages monthly: `npm update`
- Review and update content in `content.json` quarterly
- Check Google Sheets integration monthly
- Test contact form functionality monthly
- Review analytics and user feedback

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add route in `src/App.tsx`
3. Add navigation link in `src/components/Header.tsx`
4. Add footer link in `src/components/Footer.tsx` if needed

### Troubleshooting

**Contact form not submitting:**
- Verify Google Apps Script URL is correct
- Check Google Apps Script permissions
- Ensure "Anyone" has access to the web app
- Check browser console for errors

**Images not loading:**
- Verify image paths are correct
- Ensure images are in the `public/` directory
- Check file extensions match content.json references
- Clear browser cache

**Styling issues:**
- Run `npm run build` to check for CSS errors
- Verify Tailwind classes are correct
- Check browser console for warnings

## License

This project is proprietary and confidential. All rights reserved.

## Support

For technical support or questions:
- Email: info@IPCMP.com
- Phone: +1 (555) 123-4567
