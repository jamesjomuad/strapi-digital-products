const strapi = require("@strapi/strapi");

async function resetProducts() {
  try {
    const app = await strapi().load();

    console.log("🧹 Cleaning up products...");

    // Delete all products
    const products = await app.entityService.findMany("api::product.product");
    for (const product of products) {
      await app.entityService.delete("api::product.product", product.id);
    }

    console.log("✅ All products deleted");

    // Optional: Delete categories too
    console.log("🧹 Cleaning up categories...");
    const categories = await app.entityService.findMany(
      "api::category.category"
    );
    for (const category of categories) {
      await app.entityService.delete("api::category.category", category.id);
    }

    console.log("✅ All categories deleted");
    process.exit(0);
  } catch (error) {
    console.error("❌ Reset failed:", error);
    process.exit(1);
  }
}

if (require.main === module) {
  resetProducts();
}

module.exports = resetProducts;
