module.exports = {
    async beforeCreate(event) {
        const { data } = event.params;

        if (data.firstName && data.lastName) {
            data.fullName = `${data.firstName} ${data.lastName}`;
        }
    },

    async beforeUpdate(event) {
        const { data } = event.params;

        if (data.firstName && data.lastName) {
            data.fullName = `${data.firstName} ${data.lastName}`;
        }
    },
};
