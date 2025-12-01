# Clothing E-Commerce Backend

Backend API for the Clothing E-Commerce application.

## Deployment on Render

### Environment Variables Required:

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT secret key
- `JWT_EXPIRE` - JWT expiration time (e.g., 7d)
- `EMAIL_USER` - Gmail address for sending emails
- `EMAIL_PASS` - Gmail app password
- `FRONTEND_URL` - Frontend deployment URL (e.g., https://your-app.vercel.app)
- `NODE_ENV` - Set to "production"

### Build Command:
```
npm install
```

### Start Command:
```
npm start
```

### Seeding Database (Optional - Run manually):
```
npm run seed
```

## API Documentation

Base URL: `https://your-backend-url.onrender.com/api`

### Endpoints:
- Auth: `/api/auth/*`
- Products: `/api/products/*`
- Cart: `/api/cart/*`
- Orders: `/api/orders/*`