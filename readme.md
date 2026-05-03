# Local Mechanics Service - Booklio

A full-stack web application for booking and managing local mechanic services. This platform connects customers with service providers, enabling seamless booking, service management, and provider reviews.

## Overview

Booklio is a comprehensive service booking platform designed to help customers find and book local mechanics, while providing service providers with tools to manage their offerings, schedules, and customer reviews.

## Tech Stack

### Frontend
- **React** 19.2.0 - UI framework
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS
- **Redux Toolkit** - State management
- **React Hook Form** - Form management
- **React Router** - Client-side routing
- **FullCalendar** - Calendar scheduling
- **Radix UI** - Accessible UI components
- **Date-fns** - Date utilities

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type-safe development
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Bcrypt** - Password encryption
- **Cloudinary** - Image upload service
- **Multer** - File handling
- **Zod** - Schema validation

## Project Structure

```
├── client/                    # Frontend application
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── admin/        # Admin panel components
│   │   │   ├── customer/     # Customer-facing components
│   │   │   ├── provider/     # Provider-facing components
│   │   │   └── ui/           # Reusable UI components
│   │   ├── pages/            # Page components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Utility libraries
│   │   ├── slice/            # Redux slices
│   │   ├── types/            # TypeScript types
│   │   ├── validations/      # Form validations
│   │   └── utilis/           # Helper utilities
│   └── vite.config.ts        # Vite configuration
│
└── server/                    # Backend application
    ├── controllers/          # Route handlers
    ├── models/              # Database models
    ├── routes/              # API routes
    ├── middleware/          # Express middleware
    ├── config/              # Configuration
    ├── utils/               # Helper utilities
    ├── validations/         # Data validations
    └── db.ts                # Database connection
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB instance
- Cloudinary account (for image uploads)

### Step 1: Clone & Setup Environment

```bash
# Client setup
cd client
npm install
cp .env.example .env

# Server setup
cd ../server
npm install
cp .env.example .env
```

### Step 2: Configure Environment Variables

**Client (.env):**
```
VITE_API_URL=http://localhost:5000
```

**Server (.env):**
- MongoDB connection string
- JWT secret key
- Cloudinary credentials
- CORS origin settings

## Running Locally

### Development Mode

**Terminal 1 - Client:**
```bash
cd client
npm run dev
```
Server runs on `http://localhost:5173`

**Terminal 2 - Server:**
```bash
cd server
npm run dev
```
Server runs on `http://localhost:5000`

### Production Build

```bash
# Client
cd client
npm run build
npm run preview

# Server
cd server
npm run build
npm start
```

## Key Features

### For Customers
- Browse available services and service providers
- Search and filter services by category
- Book services with calendar scheduling
- Manage bookings
- Write reviews and ratings
- User profile management
- Real-time booking notifications

### For Service Providers
- Register and create service profiles
- Manage service offerings and categories
- Set availability and schedule
- View and manage bookings
- Respond to customer reviews
- Dashboard with booking analytics
- Upload service images

### For Administrators
- Manage service categories
- Monitor platform activity
- Manage providers and customers
- Content moderation

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout

### Services
- `GET /api/v1/services` - Get all services
- `POST /api/v1/services` - Create service
- `GET /api/v1/services/:id` - Get service details
- `PATCH /api/v1/services/:id` - Update service

### Bookings
- `GET /api/v1/bookings` - Get user bookings
- `POST /api/v1/bookings` - Create booking
- `PATCH /api/v1/bookings/:id` - Update booking status

### Reviews
- `GET /api/v1/reviews/:serviceId` - Get reviews
- `POST /api/v1/reviews` - Create review
- `DELETE /api/v1/reviews/:id` - Delete review

### Categories
- `GET /api/v1/categories` - Get all categories
- `POST /api/v1/categories` - Create category

### Search
- `GET /api/v1/search` - Search services

### Health Check
- `GET /api/v1/health` - Server health status

## Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set root directory to `client`
3. Add environment variable: `VITE_API_URL` pointing to backend
4. Vercel.json handles React Router routing automatically

### Backend (Render)
1. Create new Web Service on Render
2. Set root directory to `server`
3. Build command: `npm install && npm run build`
4. Start command: `npm start`
5. Add all required environment variables
6. Use `/api/v1/health` endpoint to verify deployment

## Security Considerations

- All passwords are hashed using bcrypt
- JWT tokens for secure authentication
- CORS configured for allowed origins
- Environment variables for sensitive data
- HTTPS recommended for production
- Secure cookie handling for cross-origin requests

## Development Workflow

### Code Style
- ESLint configured for code quality
- TypeScript for type safety
- Tailwind CSS for consistent styling

### Build Process
- Frontend: TypeScript → Vite → Optimized bundles
- Backend: TypeScript → Node.js compatible JavaScript

## Troubleshooting

### Common Issues

**CORS Errors:**
- Ensure `CORS_ORIGIN` in server .env matches client URL
- Verify both client and server are running

**Database Connection:**
- Check MongoDB connection string in server .env
- Verify MongoDB service is running

**Build Failures:**
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npm run build`

## Project Status

This is a production-ready application with deployment configurations included. Regular updates and maintenance are recommended for security patches and feature improvements.

## Contributing

When contributing to this project:
1. Follow the existing code structure
2. Use TypeScript for new code
3. Maintain component modularity
4. Add appropriate validations
5. Test locally before deployment

---

**Note:** For sensitive information like API credentials, refer to the `.env.example` files included in both client and server directories.
