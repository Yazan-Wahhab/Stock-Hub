import { Link, useNavigate } from "react-router-dom";
import styles from "./Home.module.css";
import MyChart from "./MyChart";
import MyChart2 from "./MyChart2";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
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
} from "lucide-react";

const Home = () => {
    const username = localStorage.getItem("username");
    const role = localStorage.getItem("role");
    // const location = useLocation();
    // const role = location.state?.role;
    console.log(`Role ${role}`);
    const navigate = useNavigate();
    const [topPrice, setTopPrice] = useState([]);
    const [summary, setsummary] = useState({});
    const sortDataAsc = (data, key) => {
        return [...data].sort((b, a) => a[key] - b[key]);
    };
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
            setsummary(data);
        } catch (err) {
            console.error("Error loading portfolio:", err);
        }
    };
    const topRating = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch("http://stockhub.runasp.net/api/stock", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (!res.ok) {
                throw new Error("Failed to fetch portfolio");
            }
            const data = await res.json();
            setTopPrice(sortDataAsc(data, "purchase_Price"));
        } catch (err) {
            console.error("Error loading portfolio:", err);
        }
    };

    useEffect(() => {
        if (role != "0") {
            dataFetched();
            topRating();
        }
    }, [role]);
    console.log(role);
    return (
        <>
            <div className={styles.fatherHome}>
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
                <div className={styles.home}>
                    <div className={styles.welcomeHome}>
                        <div>
                            {role === "0" && <p>Welcome, Guest! 👋🏽</p>}
                            {(role === "1" || role === "2") && (
                                <p>Welcome, {username}! 👋🏽</p>
                            )}
                        </div>
                        <div>
                            <TrendingUp
                                size={100}
                                color="#cceae7"
                                style={{ opacity: "0.4" }}
                            />
                        </div>
                    </div>
                    <div className={styles.aboutHome}>
                        <div className={styles.firstAbout}>
                            <p
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                }}
                            >
                                About Stock Hub
                                <TrendingUp size={40} color="white" />
                            </p>
                        </div>
                        <div className={styles.secondAbout}>
                            Stock Hub is a comprehensive platform for managing
                            and buying stocks. The platform allows you to browse
                            stock markets, manage your investment portfolio, add
                            stocks to your shopping cart, and track financial
                            company data. You can also comment on companies and
                            learn about stock ratings from other investors.
                        </div>
                    </div>
                    <div className={styles.quickLinksCaption}>Quick Links</div>
                    <div className={styles.quickLinks}>
                        <div
                            className={styles.stocksLink}
                            onClick={() => {
                                navigate("/stocks", {
                                    state: { role: role },
                                });
                            }}
                        >
                            <div
                                className={styles.iconLink}
                                style={{ backgroundColor: "#00bba7" }}
                            >
                                <TrendingUp size={35} color="white" />
                            </div>
                            <div>Stocks</div>
                            <div>Browse and buy stocks</div>
                        </div>
                        <div
                            className={styles.companiesLink}
                            onClick={() => {
                                navigate("/companies", {
                                    state: { role: role },
                                });
                            }}
                        >
                            <div
                                className={styles.iconLink}
                                style={{ backgroundColor: "#00bc7d" }}
                            >
                                <Building size={30} color="white" />
                            </div>
                            <div>Companies</div>
                            <div>View company data</div>
                        </div>
                        <div
                            className={styles.portfoioLink}
                            onClick={() => {
                                navigate("/portfolio", {
                                    state: { role: role },
                                });
                            }}
                        >
                            <div
                                className={styles.iconLink}
                                style={{ backgroundColor: "#00b8db" }}
                            >
                                <Briefcase size={28} color="white" />
                            </div>
                            <div>Portfolio</div>
                            <div>Manage your portfolio</div>
                        </div>
                        <div
                            className={styles.priceLink}
                            onClick={() => {
                                navigate("/price", {
                                    state: { role: role },
                                });
                            }}
                        >
                            <div
                                className={styles.iconLink}
                                style={{ backgroundColor: "#7ccf00" }}
                            >
                                <Clock3 size={28} color="white" />
                            </div>
                            <div>Price History</div>
                            <div>Track price history</div>
                        </div>
                        <div
                            className={styles.commentLink}
                            onClick={() => {
                                navigate("/comments", {
                                    state: { role: role },
                                });
                            }}
                        >
                            <div
                                className={styles.iconLink}
                                style={{ backgroundColor: "#00c951" }}
                            >
                                <MessageCircle size={30} color="white" />
                            </div>
                            <div>Comments</div>
                            <div>User reviews and ratings</div>
                        </div>
                        <div className={styles.cartLink}>
                            <div
                                className={styles.iconLink}
                                style={{ backgroundColor: "#009966" }}
                            >
                                <ShoppingCart size={25} color="white" />
                            </div>
                            <div>Shopping Cart</div>
                            <div>View selected stocks</div>
                        </div>
                    </div>
                    <div className={styles.aboveCharts}>
                        <div className={styles.firstAboveCharts}>
                            <p style={{ color: "#cefafe" }}>Portfolio Value</p>
                            {summary.portfolioValue !== undefined ? (
                                <h1>${summary.portfolioValue}</h1>
                            ) : (
                                <p>none</p>
                            )}
                        </div>
                        <div
                            style={{ marginRight: "5px" }}
                            className={styles.secondAboveCharts}
                        >
                            <p style={{ color: "#cefafe" }}>Total Dividends</p>
                            {summary.totalDividends !== undefined ? (
                                <h1>${summary.totalDividends}</h1>
                            ) : (
                                <p>none</p>
                            )}
                        </div>
                        <div
                            style={{ marginRight: "20px" }}
                            className={styles.thirdAboveCharts}
                        >
                            <p style={{ color: "#cefafe" }}>Holdings</p>
                            {summary.totalHoldings !== undefined ? (
                                <h1>{summary.totalHoldings}</h1>
                            ) : (
                                <p>none</p>
                            )}
                        </div>
                    </div>
                </div>

                <footer>
                    <div className={styles.chartOne}>
                        <h3
                            style={{
                                color: "black",
                                marginBottom: "10px",
                                // marginLeft: "50px",
                            }}
                        >
                            Stock Purchase Prices
                        </h3>
                        <MyChart topPrice={topPrice} />
                    </div>
                    <div className={styles.tabelHome}>
                        <h3>Top Holdings</h3>
                        <table>
                            <thead>
                                <tr>
                                    <th>Symbol</th>
                                    <th>Company</th>
                                    <th>Purchase Price</th>
                                    <th>Market Cap</th>
                                </tr>
                            </thead>
                            <tbody>
                                {topPrice.slice(0, 3).map((ele) => (
                                    <tr key={ele.id}>
                                        <th>{ele.symbole}</th>
                                        <td>{ele.company_Name}</td>
                                        <td>{ele.purchase_Price}</td>
                                        <td>{ele.marketCub}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </footer>
            </div>
        </>
    );
};

export default Home;
