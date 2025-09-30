module.exports = {
	async beforeCreate(event) {
		const { data } = event.params;
		if (data.product && data.users_permissions_user) {
			// Fetch related product
			const product = await strapi.entityService.findOne(
				"api::product.product",
				data.product,
				{ fields: ["name"] }
			);

			// Fetch related user
			const user = await strapi.entityService.findOne(
				"plugin::users-permissions.user",
				data.users_permissions_user,
				{ fields: ["username"] }
			);

			if (product && user) {
				data.name = `${product.name} - ${user.username}`;
			}
		}
	},

	async beforeUpdate(event) {
		const { data, where } = event.params;

		console.log("✅ Before Update Lifecycle Triggered", { data, where });
	}
};
