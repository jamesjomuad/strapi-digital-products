const { faker } = require('@faker-js/faker');

async function seedProducts() {
  console.log('🌱 Starting product seeding...');
  
  try {
    // Import and initialize Strapi correctly
    const strapi = await require('@strapi/strapi')({
      appDir: __dirname,
      serveAdminPanel: false,
      autoReload: false,
    }).load();
    
    console.log('✅ Strapi loaded successfully');

    // Sample categories
    const categories = [
      'Electronics',
      'Clothing',
      'Food & Beverages',
      'Books',
      'Home & Garden',
      'Sports',
      'Beauty',
      'Toys'
    ];

    const categoryIds = [];
    
    // Create or get categories
    for (const categoryName of categories) {
      try {
        const existingCategories = await strapi.entityService.findMany('api::category.category', {
          filters: { name: categoryName }
        });

        if (existingCategories.length === 0) {
          const newCategory = await strapi.entityService.create('api::category.category', {
            data: {
              name: categoryName,
              description: `${categoryName} products for your store`
            }
          });
          console.log(`✅ Created category: ${categoryName}`);
          categoryIds.push(newCategory.id);
        } else {
          console.log(`📁 Category exists: ${categoryName}`);
          categoryIds.push(existingCategories[0].id);
        }
      } catch (error) {
        console.error(`❌ Error with category ${categoryName}:`, error.message);
      }
    }

    // Generate sample products
    const productCount = 15; // Reduced number for testing
    let createdCount = 0;

    for (let i = 0; i < productCount; i++) {
      try {
        const productName = faker.commerce.productName();
        const cost = parseFloat(faker.commerce.price(5, 50));
        const price = parseFloat((cost * faker.number.float({ min: 1.3, max: 2.5 })).toFixed(2));
        const stock = faker.number.int({ min: 0, max: 100 });
        
        const randomCategoryId = faker.helpers.arrayElement(categoryIds);

        await strapi.entityService.create('api::product.product', {
          data: {
            name: productName,
            description: faker.commerce.productDescription(),
            sku: `SKU-${faker.string.alphanumeric(6).toUpperCase()}-${faker.number.int({ min: 1000, max: 9999 })}`,
            price: price,
            cost: cost,
            stock: stock,
            low_stock_threshold: faker.number.int({ min: 2, max: 10 }),
            category: randomCategoryId,
            taxable: faker.datatype.boolean({ probability: 0.8 }),
            active: true
          }
        });
        
        createdCount++;
        console.log(`📦 Created product: ${productName} ($${price})`);
        
      } catch (error) {
        console.error(`❌ Error creating product ${i + 1}:`, error.message);
      }
    }

    console.log(`🎉 Successfully seeded ${createdCount} products!`);
    
    // Properly destroy Strapi instance
    await strapi.destroy();
    console.log('🔄 Strapi instance destroyed');
    process.exit(0);

  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  seedProducts();
}

module.exports = seedProducts;