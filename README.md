# Bombay House Restaurant Website

A modern restaurant website for Bombay House featuring authentic North Indian cuisine with online ordering and buffet reservation system.

## Project Structure

```
techhub-electronics/
├── public/                 # Frontend HTML files
│   ├── index.html         # Homepage
│   ├── products.html      # Menu & ordering page
│   └── contact.html       # Contact information
├── assets/                # Static assets
│   ├── css/              # Stylesheets
│   │   └── styles.css    # Main stylesheet
│   ├── js/               # JavaScript files
│   │   └── products.js   # Menu functionality & cart
│   └── images/           # Image assets
│       └── logo.png      # Restaurant logo
├── sql/                   # Database files
│   ├── database_setup.sql # Database schema
│   └── add_images.sql    # Sample data
├── node_modules/          # NPM dependencies
├── server.js             # Node.js server
├── package.json          # Project dependencies
├── package-lock.json     # Locked dependencies
└── README.md             # This file
```

## Features

### 🍽️ Menu Categories
- **Appetizers** (🥟) - Traditional starters
- **Curries** (🍛) - Rich and aromatic North Indian dishes
- **Biryani** (🍚) - Fragrant rice dishes
- **Tandoori** (🍖) - Fresh from clay tandoor oven
- **Desserts** (🍰) - Traditional Indian sweets
- **Beverages** (🥤) - Lassi and traditional drinks

### 📱 Category Navigation
- Beautiful category tabs with icons
- Filter menu items by category
- "All Items" view with organized sections
- Responsive design for mobile devices

### 🛒 Online Ordering
- Add items to cart with quantities
- Special instructions for each item
- Multiple order types:
  - Delivery (30-45 min)
  - Pickup (20-30 min)
  - Dine In
  - Buffet Reservation ($17.95/person)

### 🍽️ Buffet Reservations
- Time slot selection
- Number of people (1-20)
- Real-time price calculation
- Special reservation confirmation

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd techhub-electronics
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MySQL database**
   - Create a MySQL database named `bombayhouse_restaurant`
   - Run the SQL files in the `sql/` directory:
     ```bash
     mysql -u root -p bombayhouse_restaurant < sql/database_setup.sql
     mysql -u root -p bombayhouse_restaurant < sql/add_images.sql
     ```

4. **Update database credentials**
   - Edit `server.js` and update the MySQL connection details:
     ```javascript
     const db = mysql.createConnection({
         host: 'localhost',
         user: 'your_username',
         password: 'your_password',
         database: 'bombayhouse_restaurant'
     });
     ```

5. **Start the server**
   ```bash
   node server.js
   ```

6. **Open in browser**
   - Navigate to `http://localhost:3000`

## API Endpoints

- `GET /` - Homepage
- `GET /products.html` - Menu & ordering page
- `GET /contact.html` - Contact page
- `GET /api/products` - JSON API for menu items
- `GET /assets/*` - Static assets (CSS, JS, images)

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js with built-in HTTP module
- **Database**: MySQL
- **Styling**: Custom CSS with gradients and animations
- **Icons**: Unicode emojis for consistent cross-platform display

## Database Schema

### Products Table
- `RecNumber` - Record ID
- `ID` - Product ID (with category prefix)
- `Name` - Product name
- `Description` - Product description
- `Cost` - Price

### Category Prefixes
- `APP` - Appetizers
- `CURRY` - Curries
- `BIRYANI` - Biryani dishes
- `TANDOOR` - Tandoori items
- `DESS` - Desserts
- `BEV` - Beverages

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

© 2025 Bombay House Restaurant. All rights reserved.