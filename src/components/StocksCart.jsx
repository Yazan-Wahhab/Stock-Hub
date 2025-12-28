import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import styles from "./StocksCart.module.css";
import { useNavigate } from "react-router-dom";
import {
    Camera,
    Search,
    ShoppingBasket,
    ShoppingCart,
    TrendingUp,
    Building,
    Briefcase,
    Clock3,
    MessageCircle,
    Send,
} from "lucide-react";
const StocksCart = () => {
    // جلب البيانات من localStorage عند تحميل الصفحة
    const storedStocks = JSON.parse(localStorage.getItem("stocksCart")) || {};
    const [cartStocks, setCartStocks] = useState(storedStocks);

    // ✅ تعديل: إضافة useEffect لتحديث الـ localStorage كل مرة يتغير فيها cartStocks
    useEffect(() => {
        localStorage.setItem("stocksCart", JSON.stringify(cartStocks));
    }, [cartStocks]);

    const handleSubmit = () => {
        const token = localStorage.getItem("token");

        const requests = Object.entries(cartStocks).map(([symbol, data]) =>
            fetch(
                `http://stockhub.runasp.net/api/portfolio?Symbole=${symbol}&quantity=${data.quantity}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        symbol: symbol,
                        quantity: data.quantity,
                        purchasePrice: data.purchasePrice,
                    }),
                }
            )
        );

        Promise.all(requests)
            .then(() => {
                toast.success("Stocks added successfully!");
                setCartStocks({});
                // ✅ تعديل: حذف العناصر من localStorage بعد الإرسال
                localStorage.removeItem("stocksCart");
            })
            .catch(() => {
                toast.error("Failed to add stocks.");
            });
    };

    // ✅ تعديل: وظيفة لحذف سهم من السلة وتحديث localStorage
    const handleDelete = (symbol) => {
        const newCart = { ...cartStocks };
        delete newCart[symbol];
        setCartStocks(newCart);
    };
    const role = localStorage.getItem("role");
    const [totalAmount, setTotalAmount] = useState(0);
    const [totalShares, setTotalShares] = useState(0);
    useEffect(() => {
        let amount = 0;
        let shares = 0;

        Object.values(cartStocks).forEach((item) => {
            amount += item.purchasePrice * item.quantity;
            shares += item.quantity;
        });

        setTotalAmount(amount);
        setTotalShares(shares);
    }, [cartStocks]);

    const navigate = useNavigate();
    return (
        <div>
            <div className={styles.headNav}>
                <h2
                    className={styles.nameNav}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "15px",
                    }}
                >
                    <span>
                        <TrendingUp size={40} color="white" />
                    </span>
                    Stock Hub
                </h2>
                <ul>
                    <li
                        onClick={() => {
                            navigate("/home", {
                                state: { role: role },
                            });
                        }}
                        // style={{
                        //     backgroundColor: "#009689",
                        // }}
                    >
                        Home
                    </li>
                    <li
                        onClick={() => {
                            navigate("/stocks", {
                                state: { role: role },
                            });
                        }}
                    >
                        Stocks
                    </li>
                    <li
                        onClick={() => {
                            navigate("/companies", {
                                state: { role: role },
                            });
                        }}
                    >
                        Companies
                    </li>
                    <li
                        onClick={() => {
                            navigate("/portfolio", {
                                state: { role: role },
                            });
                        }}
                    >
                        Portfolio
                    </li>
                    <li
                        onClick={() => {
                            navigate("/price", {
                                state: { role: role },
                            });
                        }}
                    >
                        Price History
                    </li>
                    <li
                        onClick={() => {
                            navigate("/comments", {
                                state: { role: role },
                            });
                        }}
                    >
                        Comments
                    </li>
                    <li
                        onClick={() => {
                            navigate("/StocksCart");
                        }}
                    >
                        <ShoppingCart size={25} />
                    </li>
                    <li className={styles.logoutBtn}>
                        {(role == "1" || role == "2") && (
                            <button
                                onClick={() => {
                                    localStorage.removeItem("token");
                                    localStorage.removeItem("role");
                                    localStorage.removeItem("username");
                                    navigate("/signin");
                                }}
                            >
                                Logout
                            </button>
                        )}
                        {role == "0" && (
                            <button
                                onClick={() => {
                                    navigate("/signin");
                                }}
                            >
                                Signin
                            </button>
                        )}
                    </li>
                </ul>
            </div>

            {Object.keys(cartStocks).length === 0 ? (
                <p className={styles.emptyMessage}>
                    <div className={styles.cartIcon}>
                        <ShoppingCart
                            size={80}
                            color="grey"
                            style={{ opacity: "0.4" }}
                        />
                    </div>
                    <p
                        style={{
                            fontWeight: "100",
                            color: "#4a5565",
                            marginTop: "10px",
                        }}
                    >
                        Cart is Empty
                    </p>
                    <p
                        style={{
                            fontSize: "15px",
                            fontWeight: "100",
                            color: "#6a728a",
                            marginTop: "10px",
                        }}
                    >
                        You haven't added any stocks to the cart yet
                    </p>
                </p>
            ) : (
                <div className={styles.fatherTableCart}>
                    <div className={styles.welcomeCart}>
                        <h1>Shopping Cart 🛒</h1>
                        <p>Stocks selected for purchase</p>
                    </div>
                    <div className={styles.divTableCart}>
                        <table className={styles.tableCart}>
                            <thead className={styles.theadCart}>
                                <tr>
                                    <th>Company Name</th>
                                    <th>Purchase Price</th>
                                    <th>Quantity</th>
                                    <th>Total Price</th>
                                    <th className={styles.action}>Action</th>
                                </tr>
                            </thead>
                            <tbody className={styles.tbodyCart}>
                                {Object.entries(cartStocks).map(
                                    ([symbol, data]) => (
                                        <tr key={symbol}>
                                            <th>{symbol}</th>
                                            <td>$ {data.purchasePrice}</td>
                                            <td>{data.quantity}</td>
                                            <td className={styles.totalPriceTd}>
                                                ${" "}
                                                {data.purchasePrice *
                                                    data.quantity}
                                            </td>
                                            <td className={styles.yazan}>
                                                {/* ✅ تعديل: زر حذف للسهم */}
                                                <button
                                                    className={styles.deleteBtn}
                                                    onClick={() =>
                                                        handleDelete(symbol)
                                                    }
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    )
                                )}
                            </tbody>
                        </table>
                    </div>
                    <div className={styles.lastCart}>
                            <div className={styles.footerCart}>
                                <div className={styles.footerPartOne}>
                                    <p>Total Shares</p>
                                    <p>{totalShares} shares</p>
                                </div>

                                <div className={styles.footerPartTwo}>
                                    <p>Total Amount</p>
                                    <p>${totalAmount.toFixed(2)}</p>
                                </div>
                            </div>
                        <button
                            className={styles.btnSubmitCart}
                            onClick={handleSubmit}
                        >
                            Submit
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StocksCart;
