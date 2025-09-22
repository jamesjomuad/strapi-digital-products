'use strict';

module.exports = ({ strapi }) => ({
  async createOrder(orderData) {
    const { items, customer, ...rest } = orderData;

    // Calculate totals
    let subtotal = 0;
    for (const item of items) {
      const product = await strapi.entityService.findOne('api::product.product', item.product);
      subtotal += product.price * item.quantity;
    }

    const tax = subtotal * 0.08; // Example 8% tax
    const total = subtotal + tax;

    // Create order
    const order = await strapi.entityService.create('api::order.order', {
      data: {
        ...rest,
        order_number: `ORD-${Date.now()}`,
        customer: customer,
        items: items,
        subtotal: subtotal,
        tax_amount: tax,
        total: total,
        status: 'pending',
        payment_status: 'pending'
      }
    });

    // Update inventory
    for (const item of items) {
      await strapi.service('api::inventory-log').updateInventory(
        item.product,
        -item.quantity, // Subtract for sale
        'sale',
        order.id
      );
    }

    return order;
  }
});