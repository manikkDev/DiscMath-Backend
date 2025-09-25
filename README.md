# Discrete Mathematics Learning Platform - Backend API

A professional Node.js backend API with Express.js and Firestore integration for the Discrete Mathematics Learning Platform.

## 🚀 Features

- **Authentication System**: Complete sign-up/sign-in with JWT tokens
- **Firestore Integration**: Cloud-based NoSQL database
- **Security**: Helmet, CORS, rate limiting, input validation
- **Password Security**: Bcrypt hashing with strong password requirements
- **Professional Structure**: Modular architecture with controllers, services, and middleware
- **Error Handling**: Comprehensive error handling and validation
- **Development Tools**: Nodemon for hot reloading, Jest for testing

## 📁 Project Structure

```
discrete-math-backend/
├── src/
│   ├── config/
│   │   └── firebase.js          # Firebase Admin SDK configuration
│   ├── controllers/
│   │   └── authController.js    # Authentication logic
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication middleware
│   │   └── errorHandler.js      # Global error handling
│   ├── models/
│   │   └── User.js              # User model and validation
│   ├── routes/
│   │   └── auth.js              # Authentication routes
│   ├── services/
│   │   └── userService.js       # Firestore user operations
│   └── server.js                # Main server file
├── tests/                       # Test files
├── docs/                        # Documentation
├── .env.example                 # Environment variables template
├── .gitignore                   # Git ignore rules
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
cd discrete-math-backend
npm install
```

### 2. Firebase Setup

#### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: `discrete-math-learning`
4. Enable Google Analytics (optional)
5. Click "Create project"

#### Step 2: Enable Firestore

1. In your Firebase project, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (we'll configure security rules later)
4. Select a location closest to your users
5. Click "Done"

#### Step 3: Create Service Account

1. Go to Project Settings (gear icon) → "Service accounts"
2. Click "Generate new private key"
3. Download the JSON file
4. Keep this file secure - it contains sensitive credentials

#### Step 4: Get Firebase Configuration

From the downloaded JSON file, you'll need these values:

- `project_id`
- `private_key_id`
- `private_key`
- `client_email`
- `client_id`
- `client_x509_cert_url`

### 3. Environment Configuration

1. Copy the example environment file:

```bash
copy .env.example .env
```

2. Fill in your Firebase credentials in `.env`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
JWT_EXPIRES_IN=7d

# Firebase Configuration (from your service account JSON)
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY_ID=your_private_key_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nyour_private_key_here\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_CLIENT_ID=your_client_id
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
FIREBASE_CLIENT_X509_CERT_URL=your_cert_url

# CORS Configuration
FRONTEND_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

**Important Notes:**

- Generate a strong JWT_SECRET (at least 32 characters)
- The FIREBASE_PRIVATE_KEY should include the full key with newlines as `\\n`
- Never commit the `.env` file to version control

### 4. Start the Server

#### Development Mode (with hot reloading):

```bash
npm run dev
```

#### Production Mode:

```bash
npm start
```

The server will start on `http://localhost:5000`

### 5. Test the API

Visit `http://localhost:5000/health` to verify the server is running.

## 📡 API Endpoints

### Authentication Routes

#### POST `/api/auth/signup`

Create a new user account.

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response:**

```json
{
  "success": true,
  "token": "jwt_token_here",
  "data": {
    "user": {
      "id": "user_id",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "student",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

#### POST `/api/auth/signin`

Sign in with existing credentials.

**Request Body:**

```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

#### GET `/api/auth/me`

Get current user information (requires authentication).

**Headers:**

```
Authorization: Bearer your_jwt_token
```

#### POST `/api/auth/logout`

Logout user (client-side token removal).

## 🔒 Security Features

- **Password Requirements**: Minimum 8 characters with uppercase, lowercase, number, and special character
- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: Prevents brute force attacks
- **Input Validation**: Comprehensive request validation
- **CORS Protection**: Configured for your frontend domain
- **Helmet Security**: Additional security headers

## 🧪 Testing

Run tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## 🚀 Deployment

### Environment Variables for Production

Make sure to set these in your production environment:

- `NODE_ENV=production`
- All Firebase credentials
- Strong `JWT_SECRET`
- Correct `FRONTEND_URL`

### Firestore Security Rules

Update your Firestore security rules for production:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 📝 Next Steps

1. **Set up your Firebase project** following the steps above
2. **Configure your environment variables** in the `.env` file
3. **Start the development server** with `npm run dev`
4. **Test the authentication endpoints** using a tool like Postman
5. **Connect your frontend** to these API endpoints

## 🤝 Contributing

This backend is designed to be scalable and maintainable. When adding new features:

1. Follow the existing folder structure
2. Add proper error handling
3. Include input validation
4. Write tests for new functionality
5. Update this README if needed

## 📞 Support

If you encounter any issues during setup, check:

1. Firebase project configuration
2. Environment variables are correctly set
3. Firestore is enabled in your Firebase project
4. Network connectivity to Firebase services

Happy coding! 🎉
