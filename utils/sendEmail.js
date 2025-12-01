const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Send order confirmation email
const sendOrderConfirmationEmail = async (user, order) => {
  try {
    // Build order items HTML
    const itemsHTML = order.items.map(item => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">
          ${item.name}
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">
          Size: ${item.size}
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">
          ${item.quantity}
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">
          $${item.price.toFixed(2)}
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">
          $${(item.price * item.quantity).toFixed(2)}
        </td>
      </tr>
    `).join('');

    const mailOptions = {
      from: `"Clothing Store" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject: `Order Confirmation - Order #${order._id}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background-color: #4CAF50;
              color: white;
              padding: 20px;
              text-align: center;
            }
            .content {
              padding: 20px;
              background-color: #f9f9f9;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
              background-color: white;
            }
            th {
              background-color: #f2f2f2;
              padding: 12px;
              text-align: left;
              border-bottom: 2px solid #ddd;
            }
            .total {
              font-size: 18px;
              font-weight: bold;
              text-align: right;
              padding: 20px;
              background-color: #f2f2f2;
            }
            .footer {
              text-align: center;
              padding: 20px;
              color: #777;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Order Confirmation</h1>
            </div>
            
            <div class="content">
              <h2>Thank you for your order, ${user.name}!</h2>
              <p>Your order has been successfully placed and is being processed.</p>
              
              <h3>Order Details:</h3>
              <p><strong>Order ID:</strong> ${order._id}</p>
              <p><strong>Order Date:</strong> ${new Date(order.orderDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</p>
              
              <h3>Items Ordered:</h3>
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Size</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsHTML}
                </tbody>
              </table>
              
              <div class="total">
                <p>Total Amount: $${order.totalPrice.toFixed(2)}</p>
              </div>
              
              <h3>Shipping Address:</h3>
              <p>
                ${order.shippingAddress.address}<br>
                ${order.shippingAddress.city}, ${order.shippingAddress.postalCode}<br>
                ${order.shippingAddress.country}
              </p>
              
              <p>You will receive another email once your order has been shipped.</p>
            </div>
            
            <div class="footer">
              <p>If you have any questions, please contact our support team.</p>
              <p>&copy; 2024 Clothing Store. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

module.exports = { sendOrderConfirmationEmail };