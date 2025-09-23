const axios = require('axios');

async function seedProducts() {
  const STRAPI_URL = 'http://localhost:1337';
  const API_TOKEN = process.env.STRAPI_API_TOKEN; // Get from Settings -> API Tokens

  if (!API_TOKEN) {
    console.log(`
❌ Please set STRAPI_API_TOKEN environment variable
💡 How to get it:
   1. Start Strapi: npm run develop
   2. Go to http://localhost:1337/admin
   3. Settings -> API Tokens -> Create New Token
   4. Run: export STRAPI_API_TOKEN=your-token-here
   5. Then run this script again
    `);
    return;
  }

  const products = [
    {
      data: {
        name: 'Pro Design Toolkit',
        description: 'Professional design resources with monthly updates',
        product_type: 'subscription',
        billing_intervals: ['monthly', 'annual'],
        monthly_price: 29.99,
        annual_price: 299.99,
        features: ['1000+ design assets', 'Monthly updates', 'Commercial license'],
        trial_days: 7,
        max_users: 3,
        active: true
      }
    }
  ];

  for (const product of products) {
    try {
      await axios.post(`${STRAPI_URL}/api/products`, product, {
        headers: {
          'Authorization': `Bearer ${API_TOKEN}`,
          'Content-Type': 'application/json'
        }
      });
      console.log(`✅ Created: ${product.data.name}`);
    } catch (error) {
      console.error(`❌ Error:`, error.response?.data?.error || error.message);
    }
  }
}

seedProducts();