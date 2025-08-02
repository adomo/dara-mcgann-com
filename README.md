# Personal Portfolio & Consultancy Website

A modern, responsive static website showcasing professional experience and consultancy services.

## Features

- **Responsive Design**: Optimized for all device sizes
- **Modern UI**: Clean, professional design with smooth animations
- **Portfolio Sections**: 
  - About me
  - Work experience timeline
  - Consultancy services
  - Contact form
- **Firebase Ready**: Configured for Firebase Hosting
- **Performance Optimized**: Fast loading with optimized assets

## Setup & Deployment

### Prerequisites
- Node.js and npm installed
- Firebase CLI installed (`npm install -g firebase-tools`)

### Local Development
1. Clone or download this repository
2. Open `index.html` in your browser or use a local server:
   ```bash
   npx http-server
   ```

### Firebase Deployment

1. **Initialize Firebase** (if not already done):
   ```bash
   firebase login
   firebase init hosting
   ```

2. **Update Configuration**:
   - Edit `.firebaserc` and replace `"your-project-id"` with your Firebase project ID
   - Ensure `firebase.json` points to the correct public directory

3. **Deploy**:
   ```bash
   firebase deploy
   ```

### Customization

#### Personal Information
Update the following in `index.html`:
- Replace "Your Name" with your actual name
- Update contact information (email, phone, location)
- Modify the hero section content
- Update social media links in the footer

#### Experience Section
- Edit the timeline items in the experience section
- Add or remove positions as needed
- Update company names, dates, and descriptions

#### Services Section
- Modify the service cards to reflect your consultancy offerings
- Update icons, titles, and descriptions
- Add or remove services as needed

#### Styling
- Colors can be changed in `css/styles.css`
- The main gradient uses `#667eea` and `#764ba2`
- Update the CSS custom properties for easy theme changes

#### Contact Form
The contact form currently shows a success message. To make it functional:
- Set up a backend service (Firebase Functions, Netlify Functions, etc.)
- Update the form submission handler in `js/script.js`
- Consider using services like Formspree, EmailJS, or Netlify Forms

## File Structure

```
personal-website/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles and responsive design
├── js/
│   └── script.js       # Interactive functionality
├── images/             # Directory for images (create as needed)
├── firebase.json       # Firebase hosting configuration
├── .firebaserc         # Firebase project configuration
└── README.md          # This file
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript**: Vanilla JS for interactivity
- **Firebase Hosting**: Static site hosting
- **Font Awesome**: Icons
- **Google Fonts**: Inter font family

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

This project is open source and available under the [MIT License](LICENSE).