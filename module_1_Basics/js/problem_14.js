{
    const OrderStatus = {
        PENDING: "pending",
        PROCESSING: "processing",
        SHIPPED: "shipped",
        DELIVERED: "delivered",
        CANCELLED: "cancelled"
    };
    const getStatusColor = (orderStatus) => {
        switch (orderStatus) {
            case OrderStatus.PENDING: return "yellow";
            case OrderStatus.PROCESSING: return "blue";
            case OrderStatus.SHIPPED: return "purple";
            case OrderStatus.DELIVERED: return "green";
            case OrderStatus.CANCELLED: return "red";
            default: {
                const _exhaustive = orderStatus;
                return _exhaustive;
            }
        }
    };
    console.log(getStatusColor(OrderStatus.PENDING));
}
