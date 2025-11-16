# Generous Hands - Community Support Website

A single-page website for the Generous Hands community support group, dedicated to educational upliftment and community development.

## Project Structure

```
GenerousHandsSite/
├── index.html          # Main HTML file
├── styles.css          # Stylesheet with light blue & black theme
├── main.js            # JavaScript for dynamic functionality
├── data.js            # Data model (projects, site content)
├── assets/            # Logo and other assets
├── images/            # Local images (optional)
└── README.md          # This file
```

## Features

- **Responsive Design**: Mobile-friendly layout that adapts to all screen sizes
- **Image Carousel**: Auto-advancing hero carousel (5-second intervals) with manual controls
- **Dynamic Content**: All projects and site content loaded from `data.js`
- **Current Projects**: Showcase of 2 ongoing initiatives
- **Past Projects**: 
  - Initially displays 6 recent projects
  - "View All" button to toggle visibility of remaining 9 projects
  - Each project card shows title, description, date, category, and image
- **Contact Form**: Mock submission (logs to console)
- **Color Theme**: Light blue (#3498db, #5dade2) and black (#1a1a1a, #2c3e50)

## Getting Started

1. **Open the website**: Simply open `index.html` in a web browser
2. **Customize content**: Edit `data.js` to update:
   - Project information
   - Hero images
   - Contact details
   - About Us content
3. **Add logo**: Place your logo image at `assets/logo.png`
4. **Add local images**: Store additional images in the `images/` folder and update paths in `data.js`

## Data Model (`data.js`)

All configurable content is centralized in `data.js`:

- `siteName` & `tagline`: Site branding
- `contact`: Email and phone information
- `about`: About Us section content and mission items
- `heroImages`: Array of carousel images (currently uses Unsplash URLs)
- `currentProjects`: Ongoing projects array
- `pastProjects`: Completed projects array (15 sample projects included)

### Adding/Editing Projects

Edit the `pastProjects` or `currentProjects` arrays in `data.js`:

```javascript
{
  id: "unique-id",
  title: "Project Title",
  description: "Project description...",
  imageUrl: "https://example.com/image.jpg",
  date: "2024-12",  // Format: YYYY-MM
  category: "Education"
}
```

## Contact Form

Currently implements a **mock submission** that:
- Logs form data to browser console
- Displays success message to user
- Resets the form

**To integrate a real backend later**, modify the `initializeContactForm()` function in `main.js` to send data to your server or use a service like FormSpree or EmailJS.

## Image Sources

Current project images are sourced from Unsplash with keywords:
- Community support
- Students studying
- Classrooms
- Schools
- Education

To use your own images:
1. Place images in the `images/` or `assets/` folder
2. Update image paths in `data.js`

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile, tablet, and desktop
- Uses vanilla JavaScript (no framework dependencies)

## Future Enhancements

- Backend integration for contact form
- Project filtering by category
- Image gallery/lightbox for projects
- Admin panel for content management
- Search functionality
- Newsletter signup

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, animations, responsive design
- **Vanilla JavaScript**: No frameworks or libraries
- **External Images**: Unsplash API URLs (replace with your own)

## License

© 2025 Generous Hands. All rights reserved.
