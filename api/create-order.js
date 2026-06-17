const Razorpay = require('razorpay');

module.exports = async (req, res) => {

    const razorpay = new Razorpay({
        key_id: process.env.rzp_test_T2Y67Prn9pLp8R,
        key_secret: process.env.hfnUZZTVJf6BzdQnDnLuYP3Y
    });

    const order = await razorpay.orders.create({
        amount: 100,
        currency: 'INR'
    });

    res.status(200).json({
        ...order,
        key: process.env.rzp_test_T2Y67Prn9pLp8R
    });
};
