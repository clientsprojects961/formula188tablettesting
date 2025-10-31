# Formula188cm - E-commerce Website

## Overview
This is a static e-commerce website for Formula188cm, a height growth supplement product. The website includes a landing page with product information, checkout flow, and multiple payment options including Cash on Delivery (COD), Bank Transfer, UPI, and QR code payments.

## Project Structure
- `index.html` - Main landing page with product showcase, benefits, and reviews
- `checkout.html` - Checkout page for customer information and order details
- `payment.html` - Payment method selection page
- `payment-options.html` - Alternative payment options page
- `thank-you.html` - Order confirmation page
- `bank-transfer.html` - Bank transfer payment instructions
- `upi-transfer.html` - UPI payment with QR code
- `styles.css` - Main stylesheet with responsive design
- `checkout.css` - Checkout-specific styles
- `script.js` - Main JavaScript for image carousel and animations
- `checkout.js` - Checkout form handling and validation
- `payment.js` - Payment method handling
- `payment-options.js` - Alternative payment options logic
- Product images (JPG/PNG) and QR codes

## Technology Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Libraries**: 
  - Swiper.js (image carousel)
  - Font Awesome (icons)
- **Server**: Python HTTP server (development)
- **Analytics**: Google Analytics, Facebook Pixel

## Features
- Responsive design for mobile, tablet, and desktop
- Product image carousel with Swiper.js
- Multi-step checkout flow
- Multiple payment options (COD, Bank Transfer, UPI, QR Code)
- Form validation
- Order data stored in sessionStorage
- Integration with Google Sheets (commented out in code)

## Development Setup
The website runs on a Python HTTP server bound to `0.0.0.0:5000` for Replit compatibility.

## Recent Changes
- 2025-10-31: Initial setup in Replit environment
- Added Python HTTP server for serving static files
- Configured workflow for automatic server startup
- Set up deployment configuration

## Deployment
Configured for Replit autoscale deployment, suitable for static websites.
