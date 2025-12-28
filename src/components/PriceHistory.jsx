import { useEffect, useRef, useState } from "react";
import MyChart3 from "./MyChart3";
import styles from "./PriceHistory.module.css";
import MyTableHistory from "./MyTableHistory";
import toast from "react-hot-toast";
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
} from "lucide-react";

const PriceHistory = () => {
    const refStockId = useRef();
    const refPurchase_Price = useRef();
    // const refTimestamp = useRef();
    const refVolume = useRef();
    const refSource = useRef();
    const [isOpenAdd, setIsOpenAdd] = useState(false);
    const role = localStorage.getItem("role");
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [dateChange, setDateChange] = useState([]);
    const [stocks, setStocks] = useState([]);
    const [allStocks, setAllStocks] = useState([]);
    // const [allStocksHistory, setAllStocksHistory] = useState([]);
    const refSelect = useRef();
    const refStart = useRef();
    const refEnd = useRef();
    const [clicked, setClicked] = useState("chart");
    const AddCompany = async (e) => {
        e.preventDefault();
        if (
            !refStockId.current.value ||
            !refPurchase_Price.current.value
            // !refTimestamp.current.value
        ) {
            toast.error("Please fill required fields");
            return;
        }
        setLoading(true);
        const data = {
            stockId: refStockId.current.value,
            purchase_Price: refPurchase_Price.current.value,
            // timestamp: refTimestamp.current.value,
            volume: refVolume.current.value,
            source: refSource.current.value,
        };
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(
                `http://stockhub.runasp.net/api/StockChange`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(data),
                }
            );
            if (!res.ok) {
                const errText = await res.text().catch(() => "");
                throw new Error(errText || `Request failed: ${res.status}`);
            }
            toast.success("Added successfully");

            setLoading(false);
            setIsOpenAdd(false);
            handleSubmit();
        } catch (error) {
            console.log("failed", error);
            toast.error("Add failed");
            setLoading(false);
        }
    };
    // const handleStocks = async () => {
    //     const token = localStorage.getItem("token");
    //     const result = await fetch(`http://stockhub.runasp.net/api/stock`, {
    //         headers: {
    //             Authorization: `Bearer ${token}`,
    //         },
    //     });
    //     const data = await result.json();
    //     setAllStocks(data);
    //     const respons = data.find(
    //         (item) => item.company_Name === refSelect.current.value
    //     );
    //     setStocks(respons);
    // };
    const handleStocks = async () => {
        const token = localStorage.getItem("token");
        const result = await fetch(`http://stockhub.runasp.net/api/stock`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        const data = await result.json();

        setAllStocks(data);

        // أول ما تفوت الصفحة
        if (data.length > 0) {
            setStocks(data[0]);
        }
    };
    useEffect(() => {
        handleStocks();
    }, []);
    useEffect(() => {
        if (stocks && stocks.id) {
            handleSubmit();
        }
    }, [stocks]);
    const handleSubmit = async () => {
        if (!stocks || Object.keys(stocks).length === 0) return;

        try {
            const token = localStorage.getItem("token");
            const result = await fetch(
                `http://stockhub.runasp.net/api/StockChange/ByDateRange?stockId=${stocks.id}&startDate=${refStart.current.value}&endDate=${refEnd.current.value}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!result.ok) {
                const errorText = await result.text();
                toast.error(errorText || "Something went wrong");
                setDateChange([]);
                return;
            }

            const data = await result.json();
            if (!data || data.length === 0) {
            toast.error("No data for this range");
            setDateChange([]);
            return;
        }
            setDateChange(data);
        } catch (error) {
            console.log(error);
            toast.error("Server error");
            setDateChange([]);
        }
    };

    useEffect(() => {
        handleStocks();
    }, []);
    return (
        <div className={styles.mainHistory}>
            {isOpenAdd && (
                <div className={styles.mainEdit}>
                    <div className={styles.sonEdit}>
                        <button
                            className={styles.cancelEdit}
                            onClick={() => setIsOpenAdd(false)}
                        >
                            &times;
                        </button>
                        <div className={styles.fatherInputsEdit}>
                            <input
                                ref={refStockId}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Stock ID"
                            />
                            <input
                                ref={refPurchase_Price}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Purchase Price"
                            />
                            {/* <input
                                ref={refTimestamp}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Time Stamp"
                            /> */}
                            <input
                                ref={refVolume}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Volume"
                            />
                            <input
                                ref={refSource}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Source"
                            />
                            <button
                                className={styles.btnSubmitEdit}
                                onClick={AddCompany}
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            )}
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
            <div className={styles.bodyPrice}>
                <div className={styles.historyWelcome}>
                    <h1>My Investment Portfolio 💼</h1>
                    <div>View and manage your investments</div>
                </div>
                <div className={styles.fatherInputsHistory}>
                    <div className={styles.selectHistory}>
                        <p>Select Stock</p>
                        <select
                            ref={refSelect}
                            onChange={() => {
                                const selected = allStocks.find(
                                    (item) =>
                                        item.company_Name ===
                                        refSelect.current.value
                                );
                                setStocks(selected);
                            }}
                        >
                            {allStocks.map((ele) => (
                                <option key={ele.id} value={ele.company_Name}>
                                    {ele.company_Name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className={styles.inputsHistory}>
                        <input ref={refStart} type="date" placeholder="start" />
                        <input ref={refEnd} type="date" placeholder="end" />
                        <button
                            className={styles.submitHistory}
                            onClick={handleSubmit}
                        >
                            Submit
                        </button>
                    </div>
                </div>

                <div className={styles.typeHistory}>
                    <div className={styles.typeHistor}>
                        <span
                            className={
                                clicked === "chart"
                                    ? styles.clicked
                                    : styles.unclicked
                            }
                            onClick={() => {
                                setClicked("chart");
                            }}
                        >
                            Chart
                        </span>
                        <span
                            className={
                                clicked === "table"
                                    ? styles.clicked
                                    : styles.unclicked
                            }
                            onClick={() => {
                                setClicked("table");
                            }}
                        >
                            Table
                        </span>
                    </div>
                </div>
                <div className={styles.dataHistory}>
                    <div
                        style={{
                            background:
                                "linear-gradient(to right , #00b7a4 , #00b7a4)",
                        }}
                        className={styles.dataHistoryDiv}
                    >
                        <div>
                            <span style={{ backgroundColor: "#33c4b5" }}>
                                <Clock3 size={23} />
                            </span>
                            <p>Current Price</p>
                        </div>
                        <p className={styles.lastPData}>
                            ${stocks?.purchase_Price}
                        </p>
                    </div>

                    <div
                        style={{
                            background:
                                "linear-gradient(to right , #00b87a , #00a06b)",
                        }}
                        className={styles.dataHistoryDiv}
                    >
                        <div>
                            <span style={{ backgroundColor: "#33c291" }}>
                                <TrendingUp size={23} />
                            </span>
                            <p>Last Div</p>
                        </div>
                        <p className={styles.lastPData}>{stocks?.lastDiv}</p>
                    </div>
                    <div
                        style={{
                            background:
                                "linear-gradient(to right , #00b5d8 , #00a0c5)",
                        }}
                        className={styles.dataHistoryDiv}
                    >
                        <div>
                            <span style={{ backgroundColor: "#33bedb" }}>
                                <TrendingUp size={23} />
                            </span>
                            <p>Total Stocks</p>
                        </div>
                        <p className={styles.lastPData}>
                            {stocks?.totalStocks}
                        </p>
                    </div>
                </div>
                <div className={styles.tableChartHistory}>
                    {clicked === "chart" ? (
                        <MyChart3 dateChange={dateChange} />
                    ) : (
                        <MyTableHistory
                            dateChange={dateChange}
                            fetchData={handleSubmit}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default PriceHistory;
{
    /* <div>
                        <button
                            onClick={() => {
                                setIsOpenAdd(true);
                            }}
                        >
                            Add
                        </button>
                    </div> */
}
