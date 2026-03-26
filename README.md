# Payment Gateway Implementation

A comprehensive payment gateway integration project using **Razorpay** with Node.js backend and React frontend. This project demonstrates how to implement secure payment processing, order creation, and payment verification in a full-stack application.

## 🚀 Features

- **Secure Payment Processing** - Integration with Razorpay payment gateway
- **Order Management** - Create and track payment orders
- **Payment Verification** - Server-side payment verification using webhooks/signatures
- **Database Integration** - MongoDB for storing payment records
- **RESTful API** - Clean API endpoints for payment operations
- **Modern Frontend** - React-based user interface with Vite

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local or cloud instance)
- **Razorpay Account** - [Create account here](https://razorpay.com/)

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **Razorpay** - Payment gateway SDK
- **dotenv** - Environment variable management
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **Razorpay Checkout** - Payment interface

## 📁 Project Structure

```
payment_gateway/
├── backend/
│   ├── src/
│   │   ├── controllers/         # Business logic
│   │   │   ├── payment.controller.js
│   │   │   └── product.controller.js
│   │   ├── models/              # Database models
│   │   │   ├── payment.model.js
│   │   │   └── product.model.js
│   │   ├── routes/              # API routes
│   │   │   ├── payment.route.js
│   │   │   └── product.route.js
│   │   ├── db/                  # Database connection
│   │   │   └── db.js
│   │   └── app.js               # Express app configuration
│   ├── .env                     # Environment variables
│   ├── package.json
│   └── server.js                # Server entry point
├── frontend/
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── pages/              # Page components
│   │   └── main.jsx            # App entry point
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd payment_gateway
```

### 2. Backend Setup

#### Navigate to backend directory
```bash
cd backend
```

#### Install dependencies
```bash
npm install
```

#### Configure Environment Variables
Create a `.env` file in the backend directory:

```env
# Server Configuration
PORT=3000

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/payment_gateway

# Razorpay Configuration
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

**To get Razorpay credentials:**
1. Log in to your [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Go to Settings → API Keys
3. Generate a new key pair
4. Copy the Key ID and Key Secret to your `.env` file

#### Start the backend server
```bash
npm start
```

The backend server will run on `http://localhost:3000`

### 3. Frontend Setup

#### Navigate to frontend directory
```bash
cd ../frontend
```

#### Install dependencies
```bash
npm install
```

#### Start the development server
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another available port)

## 📡 API Endpoints

### Payment Endpoints

#### Create Order
```http
POST /api/payments/create-order
```
Creates a new Razorpay order for payment.

**Response:**
```json
{
  "id": "order_1234567890",
  "entity": "order",
  "amount": 50000,
  "amount_paid": 0,
  "amount_due": 50000,
  "currency": "INR",
  "receipt": null,
  "status": "created",
  "created_at": 1640995200
}
```

#### Verify Payment
```http
POST /api/payments/verify
```
Verifies the payment signature and updates payment status.

**Request Body:**
```json
{
  "razorpayOrderId": "order_1234567890",
  "razorpayPaymentId": "pay_1234567890",
  "signature": "generated_signature"
}
```

**Response:**
```json
{
  "status": "success"
}
```

### Product Endpoints

#### Get Products
```http
GET /api/products
```
Retrieves available products for purchase.

## 💳 Payment Flow

1. **Product Selection** - User selects a product to purchase
2. **Order Creation** - Backend creates Razorpay order
3. **Payment Initiation** - Frontend opens Razorpay checkout
4. **Payment Processing** - User completes payment on Razorpay
5. **Payment Verification** - Backend verifies payment signature
6. **Status Update** - Payment status is updated in database

## 🔧 Configuration

### Razorpay Integration

The project uses Razorpay for payment processing. Key configuration points:

1. **Environment Variables** - Set up your Razorpay credentials
2. **Webhook Configuration** - Configure webhooks for real-time payment updates
3. **Currency Support** - Default currency is INR, can be modified

### Database Schema

#### Payment Model
```javascript
{
  orderId: String,        // Razorpay order ID
  paymentId: String,      // Razorpay payment ID
  signature: String,      // Payment signature
  price: {
    amount: Number,       // Amount in smallest currency unit
    currency: String      // Currency code (INR, USD, etc.)
  },
  status: String,         // PENDING, SUCCESS, FAILED
  createdAt: Date,
  updatedAt: Date
}
```

#### Product Model
```javascript
{
  name: String,
  description: String,
  price: {
    amount: Number,
    currency: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm run test
```

## 🚀 Deployment

### Backend Deployment

1. **Environment Setup** - Configure production environment variables
2. **Database** - Set up production MongoDB instance
3. **Build** - Create production build if needed
4. **Deploy** - Deploy to your preferred hosting platform

### Frontend Deployment

1. **Build** - Create production build:
   ```bash
   npm run build
   ```
2. **Deploy** - Deploy `dist` folder to hosting service

## 🔒 Security Considerations

- **API Key Protection** - Never expose Razorpay key secrets in frontend code
- **Payment Verification** - Always verify payments on the server side
- **HTTPS** - Use HTTPS in production
- **Input Validation** - Validate all incoming payment data
- **Rate Limiting** - Implement rate limiting on payment endpoints

## 🛠️ Common Issues & Solutions

### 1. Payment Verification Fails
**Issue:** Invalid signature error during payment verification
**Solution:** Ensure the Razorpay key secret matches exactly between backend and Razorpay dashboard

### 2. CORS Errors
**Issue:** Frontend cannot connect to backend
**Solution:** Ensure CORS is properly configured in the Express app

### 3. Order Creation Fails
**Issue:** Unable to create Razorpay orders
**Solution:** Check Razorpay API key validity and account status

## 📚 Additional Resources

- [Razorpay Documentation](https://razorpay.com/docs/)
- [Razorpay Node.js SDK](https://github.com/razorpay/razorpay-node)
- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://reactjs.org/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the package.json file for details.

## 📞 Support

If you encounter any issues or have questions, please:

1. Check the [Issues](../../issues) section
2. Create a new issue with detailed information
3. Include error logs and steps to reproduce

---

**Built with ❤️ for secure payment processing**
