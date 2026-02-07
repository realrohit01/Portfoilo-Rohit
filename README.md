# Portfolio Website - Rohit Kumar Gupta

A modern, responsive, and feature-rich portfolio website built with HTML, CSS, and JavaScript.

## 📁 File Structure

```
portfolio/
│
├── index.html          # Main HTML file (semantic, accessible markup)
├── styles.css          # Comprehensive CSS with modern features
├── script.js           # JavaScript functionality
└── README.md          # This file
```

## ✨ Key Improvements

### 1. **Separated Architecture**
- Clean separation of HTML, CSS, and JavaScript
- Modular and maintainable code structure
- Easy to update and customize

### 2. **Enhanced Design**
- Modern gradient effects and animations
- Smooth transitions and hover effects
- Professional color scheme with CSS variables
- Responsive design for all screen sizes
- Custom scrollbar styling
- Floating badges and shapes for visual interest

### 3. **Performance Optimizations**
- Lazy loading for images
- Debounced scroll events
- Optimized animations
- CSS transitions instead of JavaScript animations where possible
- Efficient DOM manipulation

### 4. **Accessibility Features**
- Semantic HTML5 elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators for keyboard users
- Alt text for all images
- Proper heading hierarchy

### 5. **Interactive Features**
- Smooth scroll navigation
- Active section highlighting in navbar
- Animated skill progress circles
- Portfolio filter with smooth transitions
- Back to top button
- Contact form validation
- Custom notification system
- Click to copy email functionality

### 6. **Bug Fixes**
- Fixed circular progress animation timing
- Improved modal accessibility
- Fixed navbar collapse on mobile
- Better scroll behavior
- Resolved z-index issues
- Fixed image overflow problems

### 7. **Modern CSS Features**
- CSS Grid and Flexbox layouts
- CSS custom properties (variables)
- Modern gradient techniques
- Backdrop filters
- Smooth animations with cubic-bezier
- Media queries for responsive design

### 8. **Enhanced JavaScript**
- ES6+ syntax
- Intersection Observer API for scroll animations
- Debouncing for performance
- Event delegation where appropriate
- Error handling
- Console welcome message

## 🎨 Color Scheme

The website uses a cohesive color palette:

- **Primary**: `#6366f1` (Indigo)
- **Secondary**: `#8b5cf6` (Purple)
- **Accent**: `#ec4899` (Pink)
- **Dark**: `#1e1b4b` (Dark Blue)
- **Light**: `#f8fafc` (Light Gray)

## 📱 Responsive Breakpoints

- Desktop: 1200px and above
- Tablet: 768px - 1199px
- Mobile: Below 768px

## 🚀 Features

### Navigation
- Sticky navbar with blur effect
- Active section highlighting
- Smooth scroll to sections
- Mobile-friendly hamburger menu

### Sections

1. **Hero/Introduction**
   - Animated floating shapes
   - Gradient text effects
   - Floating badges
   - Call-to-action buttons

2. **Interest**
   - Interactive cards with hover effects
   - Icon animations
   - External links

3. **Skills**
   - Animated circular progress bars
   - Skill badges
   - Auto-animation on scroll

4. **Favourite**
   - Filter functionality
   - Card hover effects
   - Image overlay animations
   - Category badges

5. **Motivation**
   - Bootstrap carousel
   - Testimonial cards
   - Custom navigation buttons

6. **Questions/Blog**
   - Article cards
   - Modal popups for full content
   - Meta information display

7. **Contact**
   - Contact information cards
   - Form validation
   - Success/error notifications

### Additional Features
- Loading screen
- Back to top button
- Social media links
- Footer with copyright
- Custom scrollbar

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Bootstrap 5.2.3
- AOS (Animate On Scroll) Library
- Bootstrap Icons
- Google Fonts (Poppins, Playfair Display)

## 📦 External Dependencies

All dependencies are loaded via CDN:

```html
<!-- Bootstrap CSS -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/css/bootstrap.min.css" rel="stylesheet">

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700;900&display=swap" rel="stylesheet">

<!-- Bootstrap Icons -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.4/font/bootstrap-icons.css">

<!-- AOS Library -->
<link rel="stylesheet" href="https://unpkg.com/aos@next/dist/aos.css">

<!-- jQuery -->
<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.4/jquery.min.js"></script>

<!-- Bootstrap JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/js/bootstrap.bundle.min.js"></script>

<!-- AOS JS -->
<script src="https://unpkg.com/aos@next/dist/aos.js"></script>
```

## 🎯 How to Use

1. **Setup**
   ```bash
   # Create a project folder
   mkdir portfolio
   cd portfolio

   # Copy the three files
   # - index.html
   # - styles.css
   # - script.js
   ```

2. **Add Images**
   Create an `images` folder and add the following images:
   - introduction.webp
   - coding.png
   - coding2.png
   - carrom.png
   - volleyball.png
   - volleyball2.png
   - guitar.png
   - gaming.png
   - creativity.png
   - eating.png
   - motivation.png

3. **Open in Browser**
   Simply open `index.html` in your web browser.

## 🔧 Customization

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  --accent-color: #ec4899;
  /* ... */
}
```

### Updating Content
Edit the HTML in `index.html`:
- Change text content
- Update links
- Modify images
- Add/remove sections

### Adjusting Animations
Modify animation settings in `script.js`:
```javascript
AOS.init({
  duration: 1000,  // Animation duration
  offset: 100,     // Offset from viewport
  once: true,      // Animate only once
});
```

### Skill Progress Values
Update skill percentages in `script.js`:
```javascript
const progressCircles = [
  { element: '.html-css', progress: '.html-progress', value: 75, color: '#6366f1' },
  // Add or modify skills here
];
```

## 📊 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🐛 Known Issues & Solutions

1. **Images not loading**: Make sure all image paths are correct
2. **Animations not working**: Check that AOS library is loaded
3. **Mobile menu not closing**: Bootstrap JavaScript must be loaded
4. **Progress circles not animating**: Scroll to the skills section

## 🔮 Future Enhancements

Potential improvements you could add:

- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Project gallery with lightbox
- [ ] Blog integration
- [ ] Contact form backend integration
- [ ] Loading skeleton screens
- [ ] PWA (Progressive Web App) features
- [ ] Analytics integration
- [ ] SEO optimization
- [ ] Performance monitoring

## 📝 License

This project is free to use for personal and commercial purposes.

## 👨‍💻 Author

**Rohit Kumar Gupta**
- Location: Dhanbad, Jharkhand
- University: RKDF University, Ranchi
- Course: Bachelor of Computer Applications (BCA)
- Email: rohit9693gupta@gmail.com
- Instagram: [@_mr_rohittt.__](https://www.instagram.com/_mr_rohittt.__)

## 🙏 Credits

- Bootstrap for the framework
- AOS for scroll animations
- Bootstrap Icons for icons
- Google Fonts for typography
- Unsplash/Pexels for placeholder images (if used)

## 💡 Tips for Deployment

### GitHub Pages
1. Create a new repository
2. Upload all files
3. Go to Settings > Pages
4. Select main branch
5. Your site will be live at `https://username.github.io/repository-name`

### Netlify
1. Drag and drop your folder
2. Site will be live instantly
3. Free custom domain and HTTPS

### Vercel
1. Import from GitHub
2. Zero configuration deployment
3. Automatic deployments on push

## 🔍 SEO Recommendations

1. Add meta description
2. Include Open Graph tags
3. Add Twitter Card tags
4. Create a sitemap.xml
5. Add robots.txt
6. Optimize images (WebP format)
7. Add structured data (Schema.org)
8. Improve page load speed

## ♿ Accessibility Checklist

- [x] Semantic HTML
- [x] ARIA labels
- [x] Keyboard navigation
- [x] Focus indicators
- [x] Alt text for images
- [x] Proper heading hierarchy
- [x] Color contrast (WCAG AA)
- [ ] Screen reader testing (recommended)
- [ ] Accessibility audit (Lighthouse)

## 📞 Support

If you encounter any issues or have questions:
1. Check the console for errors
2. Verify all files are linked correctly
3. Ensure images exist in the correct folder
4. Clear browser cache
5. Test in different browsers

---

**Made with ❤️ by Rohit Kumar Gupta**

*Last Updated: February 2026*
