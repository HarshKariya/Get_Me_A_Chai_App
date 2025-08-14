"use client";
import React, { useEffect, useState } from "react";
import Script from "next/script";
import { fetchuser, fetchpayments, initiate } from "@/actions/useractions";

const PaymentPage = ({ username }) => {
  const [paymentform, setpaymentform] = useState({});
  const [currentUser, setcurrentUser] = useState({});
  const [payments, setpayments] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const handleChange = (e) => {
    setpaymentform({ ...paymentform, [e.target.name]: e.target.value });
  };

  const getData = async () => {
    try {
      let u = await fetchuser(username);
      setcurrentUser(u || {});
      let dbpayments = await fetchpayments(username);
      setpayments(dbpayments || []);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  const pay = async (amount) => {
    try {
      if (!amount || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
      }

      let a = await initiate(amount, username, paymentform);
      let orderId = a.id;

      var options = {
        key_id: process.env.NEXT_PUBLIC_KEY_ID,
        amount: amount,
        currency: "INR",
        name: "Get Me A Chai",
        description: "Support Creator",
        image: "https://example.com/your_logo",
        order_id: orderId,
        callback_url: `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
        prefill: {
          name: paymentform.name || currentUser.name || "",
          email: paymentform.email || currentUser.email || "",
          contact: paymentform.phone || ""
        },
        notes: { address: "Razorpay Corporate Office" },
        theme: { color: "#3399cc" }
      };

      var rzp1 = new Razorpay(options);
      rzp1.open();
    } catch (err) {
      console.error("Payment initiation failed:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      {/* Razorpay Checkout Script */}
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />

      {/* Cover Section */}
      <div className="cover w-full relative">
        <img
          className="object-cover w-full h-[250px] md:h-[350px]"
          src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxNjAwLCJ3ZSI6MX0%3D/18.gif?token-hash=zsP2VxX28Pzusuu7g5cICAJA3of1IL3Ha8GBMmmAqus%3D&token-time=1756944000"
          alt="Cover"
        />
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 rounded-lg">
          <img
            className="rounded-full border-4 border-white"
            width={60}
            height={60}
            src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/aa52624d1cef47ba91c357da4a7859cf/eyJoIjozNjAsInciOjM2MH0%3D/4.gif?token-hash=dtCn-ss7Wt1_PGK-4p2SgWN_It67EEYdaIsqgovJP_4%3D&token-time=1756080000"
            alt="Profile"
          />
        </div>
      </div>

      {/* Info Section */}
      <div className="infos flex flex-col items-center my-12 gap-2 px-4 text-center">
        <div className="font-bold text-lg">@{username}</div>
        <div className="text-slate-400">Creating Animated art for VTT's</div>
        <div className="text-slate-400">
          19,502 members · 101 posts · €18,080/release
        </div>

        <div className="payments flex flex-col lg:flex-row gap-5 w-full max-w-6xl p-4">
          {/* Supporters List */}
          <div className="supporters flex-1 bg-slate-900 rounded-lg p-5">
            <h2 className="text-2xl font-bold mb-4 text-white text-center">
              Supporters
            </h2>
            <ul className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
              {[
                { name: "Harsh", amount: "$40", msg: "Keep up the good work!" },
                { name: "Shubham", amount: "$60", msg: "Keep going!" },
                { name: "Rohan", amount: "$20", msg: "Love your work!" },
                { name: "Raj", amount: "$30", msg: "Amazing content!" },
                { name: "Anshika", amount: "$10", msg: "Your art is fantastic!" },
                { name: "Anjali", amount: "$30", msg: "Your work is inspiring!" }
              ].map((supporter, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg"
                >
                  <img
                    className="rounded-full"
                    width={40}
                    height={40}
                    src="/avatar.gif"
                    alt={`${supporter.name} avatar`}
                  />
                  <div>
                    <span className="font-semibold text-white">
                      {supporter.name}
                    </span>{" "}
                    <span className="text-green-400">
                      donated {supporter.amount}
                    </span>
                    <p className="text-sm text-gray-300 italic">
                      "{supporter.msg}"
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Payment Form */}
          <div className="makepayment flex-1 bg-slate-900 rounded-lg">
            <h2 className="text-2xl font-bold text-center mt-2 text-white">
              Make A Payment
            </h2>
            <form className="flex flex-col gap-3 p-5">
              <input
                name="name"
                onChange={handleChange}
                value={paymentform.name || ""}
                type="text"
                placeholder="Your Name"
                className="p-2 rounded-lg bg-slate-800 text-white"
              />
              <input
                name="amount"
                onChange={handleChange}
                value={paymentform.amount || ""}
                type="number"
                placeholder="Enter Amount (₹)"
                className="p-2 rounded-lg bg-slate-800 text-white"
              />
              <textarea
                onChange={handleChange}
                value={paymentform.message || ""}
                name="message"
                cols="30"
                rows="5"
                placeholder="Enter Message"
                className="p-2 rounded-lg bg-slate-800 text-white"
              ></textarea>

              <button
                onClick={(e) => {
                  e.preventDefault();
                  pay(Number.parseInt(paymentform.amount) * 100);
                }}
                type="button"
                className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 focus:ring-4 focus:outline-none focus:ring-cyan-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center cursor-pointer"
              >
                Make Payment
              </button>
            </form>

            {/* Quick Amount Buttons */}
            <div className="flex flex-wrap gap-2 mt-2 items-center justify-center p-3">
              <button className="bg-slate-800 p-3 rounded-lg cursor-pointer" onClick={() => pay(3000)}>Pay ₹30</button>
              <button className="bg-slate-800 p-3 rounded-lg cursor-pointer" onClick={() => pay(4000)}>Pay ₹40</button>
              <button className="bg-slate-800 p-3 rounded-lg cursor-pointer" onClick={() => pay(6000)}>Pay ₹60</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;
