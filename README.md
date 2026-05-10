# FixMaster - Mobile Repair Shop Website

A full-stack web application for a mobile repair shop in Ranchi, India, built with Node.js, Express, MongoDB, and EJS.

## Features

- User Authentication (Login/Signup)
- Repair Booking System
- Service Management
- Contact Form with Email Notifications
- User Dashboard
- Booking Management
- Responsive Design
- Modern UI with Tailwind CSS
- Secure Password Handling
- Session Management

## Prerequisites

Before running this project, make sure you have the following installed:

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm (comes with Node.js)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/fixmaster.git
cd fixmaster
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with the following content:
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/fixmaster

# Session Configuration
SESSION_SECRET=your-super-secret-key-change-this-in-production

# Email Configuration (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-specific-password
```

4. Set up MongoDB:

For Windows:
```bash
# Start MongoDB service
net start MongoDB

# If not installed as a service, run:
"C:\Program Files\MongoDB\Server\{version}\bin\mongod.exe"
```

For macOS/Linux:
```bash
# Start MongoDB service
sudo service mongod start

# For macOS with Homebrew:
brew services start mongodb-community
```

5. Run the application:
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
fixmaster/
├── config/                 # Configuration files
│   ├── passport.js        # Passport.js authentication config
│   └── database.js        # Database connection config
├── middleware/            # Custom middleware
│   ├── auth.js           # Authentication middleware
│   └── validation.js     # Input validation middleware
├── models/               # Database models
│   ├── User.js          # User model
│   ├── Booking.js       # Booking model
│   └── Contact.js       # Contact form model
├── public/              # Static files
│   ├── css/            # Compiled CSS
│   ├── js/             # Client-side JavaScript
│   └── images/         # Image assets
├── routes/             # Route handlers
│   ├── auth.js        # Authentication routes
│   ├── booking.js     # Booking management routes
│   └── contact.js     # Contact form routes
├── views/             # EJS templates
│   ├── partials/     # Reusable template parts
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── index.ejs     # Home page
│   ├── login.ejs     # Login page
│   ├── signup.ejs    # Registration page
│   ├── dashboard.ejs # User dashboard
│   ├── booking.ejs   # Booking form
│   └── error.ejs     # Error pages
├── .env              # Environment variables
├── .gitignore       # Git ignore rules
├── app.js           # Application entry point
├── package.json     # Project dependencies
└── README.md        # Project documentation
```

## Available Scripts

- `npm start`: Starts the application in production mode
- `npm run dev`: Starts the application in development mode with nodemon

## Environment Variables

The following environment variables are required:

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port number | 3000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/fixmaster |
| SESSION_SECRET | Session encryption key | - |
| NODE_ENV | Environment mode | development |
| SMTP_HOST | Email server host | smtp.gmail.com |
| SMTP_PORT | Email server port | 587 |
| SMTP_USER | Email server username | - |
| SMTP_PASS | Email server password | - |

## Security Features

- Password hashing using bcrypt
- Session management with express-session
- CSRF protection
- Input validation and sanitization
- Secure HTTP headers
- Rate limiting for API endpoints

## API Endpoints

### Authentication
- POST /auth/signup - Create new user account
- POST /auth/login - User login
- GET /auth/logout - User logout

### Bookings
- GET /booking/new - Get booking form
- POST /booking/new - Create new booking
- GET /booking/my-bookings - List user's bookings
- GET /booking/:id - Get booking details
- POST /booking/:id/cancel - Cancel booking

### Contact
- POST /contact - Submit contact form

## Error Handling

The application includes comprehensive error handling:
- Validation errors
- Authentication errors
- Database errors
- 404 Not Found
- 500 Server Error

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Contact

Your Name - your.email@example.com
Project Link: https://github.com/yourusername/fixmaster 