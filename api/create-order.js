const Razorpay = require('razorpay');

module.exports = async (req, res) => {

    const razorpay = new Razorpay({
        key_id: 'rzp_test_T2Y67Prn9pLp8R',
        key_secret: 'hfnUZZTVJf6BzdQnDnLuYP3Y'
    });

    const order = await razorpay.orders.create({
        amount: 100,
        currency: 'INR'
    });

    res.status(200).json({
        ...order,
        key: 'rzp_test_T2Y67Prn9pLp8R'
    });
};
