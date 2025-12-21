import mongoose  from "mongoose";

const orderSchema = new mongoose.Schema({
    users: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    orderItems: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Book",
          required: true,
        },
        qty: { type: Number, required: true }
      },
    ],
    transactionDetails: {
      method: { type: String, required: true },
      paymentId: { type: String },
      status: { type: String },
    },
    itemsPrice: {
      type: Number,
      required: true,
    },
    taxRate: {
      type: Number,
      required: true,
    },
    shippingCharges: {
      type: Number,
      required: true,
    },
    totalPrice: {
      type: Number,
      required: true,
      default: 0,
    },
    shippingDetails: {
      isAsUsersAddress: true,
      fullName: { type: String, required: true },
      address: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      country: { type: String, required: true },
      postalCode: { type: String, required: true },
      phone: { type: String, required: true },
    },
  },
  {timestamps: true}
)
  
const Order = mongoose.model("Order", orderSchema)
export default Order;