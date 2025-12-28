import React, { useEffect, useState } from "react";
import styles from "./Portfolio.module.css";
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
    DollarSign,
} from "lucide-react";
const Portfolio = () => {
    const role = localStorage.getItem("role");
    const navigate = useNavigate();
    const [portfolio, setPortfolio] = useState([]);
    const [data, setData] = useState([]);
    const [symbolDelete, setSymbolDelete] = useState();
    const Delete = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(
                `http://stockhub.runasp.net/api/portfolio/?Symbole=${symbolDelete}`,
                {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            fetchPortfolio();
            setSymbolDelete(null);
            window.location.reload();
        } catch (err) {
            console.log(err);
        }
    };
    useEffect(() => {
        if (symbolDelete) {
            Delete();
        }
    }, [symbolDelete]);
    const dataFetched = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(
                "http://stockhub.runasp.net/api/portfolio/summary",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            if (!res.ok) {
                throw new Error("Failed to fetch portfolio");
            }
            const data = await res.json();
            setData(data);
        } catch (err) {
            console.error("Error loading portfolio:", err);
        }
    };
    const fetchPortfolio = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(
                "http://stockhub.runasp.net/api/portfolio",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            if (!res.ok) {
                throw new Error("Failed to fetch portfolio");
            }
            const data = await res.json();
            setPortfolio(data);
        } catch (err) {
            console.error("Error loading portfolio:", err);
        }
    };
    useEffect(() => {
        fetchPortfolio();
    }, []);
    useEffect(() => {
        dataFetched();
    }, []);

    return (
        <div className={styles.mainPortfolio}>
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
                        {(role == 1 || role == 2) && (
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
            <div className={styles.bodyPortfolio}>
                <div className={styles.portfolioWelcome}>
                    <div className={styles.leftNavPortfolio}>
                        <h1>My Investment Portfolio 💼</h1>
                        <div>View and manage your investments</div>
                    </div>
                </div>
                <div className={styles.portfolioData}>
                    <div style={{ background: "linear-gradient(to right, #00baa6, #00a494)" }}>
                        <p style={{backgroundColor:"#33c4b5"}}>
                            <DollarSign size={23} color="white" />
                        </p>
                        <p>Total Value</p>
                        <h1>{data.portfolioValue} $</h1>
                    </div>
                    <div style={{ background: "linear-gradient(to right, #00bb7c, #00aa71)" }}>
                        <p style={{backgroundColor:"#33c291"}}>
                            <TrendingUp size={23} color="white" />
                        </p>
                        <p>Total Dividends</p>
                        <h1>{data.totalDividends}</h1>
                    </div>
                    <div style={{ background: "linear-gradient(to right, #00b6d9, #00a3c7)" }}>
                        <p style={{backgroundColor:"#33bedb"}}>
                            <Briefcase size={23} color="white" />
                        </p>
                        <p>Holdings</p>
                        <h1>{data.totalHoldings}</h1>
                    </div>
                </div>
                <div className={styles.portfolioTable}>
                    <table>
                        <thead>
                            <tr>
                                <th>Symbol</th>
                                <th>Purchase Price</th>
                                <th>Market Cap</th>
                                <th>Dividend</th>
                                <th>Quantity Value</th>
                                <th>Quantity</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {portfolio.map((stock) => (
                                <tr key={stock.companyId}>
                                    <th>{stock.symbole}</th>
                                    <td>{stock.purchase}</td>
                                    <td>{stock.marketCub}</td>
                                    <td>{stock.lastDiv}</td>
                                    <td className={styles.quantityValue}>{stock.purchase * stock.quantity} $</td>
                                    <td>{stock.quantity}</td>
                                    <td>
                                        <button
                                            className={styles.sellBtn}
                                            onClick={() => {
                                                setSymbolDelete(stock.symbole);
                                            }}
                                        >
                                            Sell
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Portfolio;
