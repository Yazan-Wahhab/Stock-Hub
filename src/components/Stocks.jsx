import React, { useState, useEffect, useRef } from "react";
import styles from "./Stocks.module.css";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import StocksCart from "./StocksCart";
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
    CandlestickChart,
    Columns,
    Rows,
    Eye,
    Pencil,
    Trash,
} from "lucide-react";
const Stocks = () => {
    const refcompany_Name = useRef();
    const refsymbole = useRef();
    const refpurchase_Price = useRef();
    const reflastDiv = useRef();
    const refiNdustry = useRef();
    const refmarketCub = useRef();
    const refcompanyId = useRef();
    const reftotalStocks = useRef();
    const navigate = useNavigate();

    const location = useLocation();
    const role = location.state?.role;
    const [idDelete, setIdDelete] = useState();
    const [companies, setCompanies] = useState([]);
    const [numOfStocks, setNumOfStocks] = useState({});
    const [loading, setLoading] = useState();
    const [isOpenAdd, setIsOpenAdd] = useState(false);
    const [upDownVar, setUpDownVar] = useState(true);
    const [stocks, setStocks] = useState([]);
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("Symbol");
    console.log(`Role is: ${role}`);
    const fetchCompany = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`http://stockhub.runasp.net/api/company`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = await res.json();
            setCompanies(data);
        } catch (err) {
            console.log("Error loading stocks:", err);
        }
    };
    // Fetch Stocks
    const fetchStocks = async () => {
        const params = new URLSearchParams({
            SortBy: sortBy,
            IsDecsending: !upDownVar,
        });

        const trimmedSearch = search.trim();
        if (trimmedSearch) {
            params.append("Search", trimmedSearch);
        }

        try {
            const token = localStorage.getItem("token");
            const res = await fetch(
                `http://stockhub.runasp.net/api/stock?${params}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            const data = await res.json();
            setStocks(data);
        } catch (err) {
            console.log("Error loading stocks:", err);
        }
    };
    // Add this inside Stocks component (with باقي الstates والدوال)
    const handleAddSingleStock = (symbol) => {
        // لو ضيف قِيمة افتراضية 1 لو المستخدم ما حدد شيء
        const qty = numOfStocks[symbol]?.quantity;
        if (role === "Guest") {
            toast.error("You must signin");
            return;
        }
        if (!qty || qty <= 0) {
            toast.error("Please select at least 1 stock");
            return;
        }

        const existingStocks =
            JSON.parse(localStorage.getItem("stocksCart")) || {};
        const updatedStocks = { ...existingStocks };

        const stockObj = stocks.find((st) => st.symbole === symbol);
        const purchasePrice = stockObj
            ? stockObj.purchase_Price
            : numOfStocks[symbol]?.purchasePrice || 0;

        if (updatedStocks[symbol]) {
            updatedStocks[symbol].quantity += qty;
        } else {
            updatedStocks[symbol] = {
                quantity: qty,
                purchasePrice: purchasePrice,
            };
        }

        localStorage.setItem("stocksCart", JSON.stringify(updatedStocks));
        toast.success("Stocks added successfully!");
        setNumOfStocks((prev) => ({
            ...prev,
            [symbol]: {
                quantity: 0,
                purchasePrice: prev[symbol]?.purchasePrice || purchasePrice,
            },
        }));
    };

    const Delete = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(
                `http://stockhub.runasp.net/api/stock/${idDelete}`,
                {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            fetchStocks();
            setIdDelete(null);
        } catch (err) {
            console.log(err);
        }
    };
    useEffect(() => {
        fetchCompany();
    }, []);
    useEffect(() => {
        if (idDelete) {
            Delete();
        }
    }, [idDelete]);
    const AddCompany = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = {
        companyId: Number(refcompanyId.current.value),
        company_Name: companies.find(
            (c) => c.id == refcompanyId.current.value
        )?.company_Name,
        symbole: refsymbole.current.value,
        purchase_Price: Number(refpurchase_Price.current.value),
        lastDiv: Number(reflastDiv.current.value),
        iNdustry: refiNdustry.current.value,
        marketCub: Number(refmarketCub.current.value),
        totalStocks: Number(reftotalStocks.current.value),
    };

    try {
        const token = localStorage.getItem("token");

        const response = await fetch(
            "http://stockhub.runasp.net/api/stock",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(data),
            }
        );

        const result = await response.json();

        // ❌ Errors from backend
        if (!response.ok) {
            // Validation errors (ASP.NET)
            if (result.errors) {
                Object.values(result.errors)
                    .flat()
                    .forEach((msg) => toast.error(msg));
            }
            // Business error
            else if (result.message) {
                toast.error(result.message);
            }
            // Fallback
            else {
                toast.error(result.title || "Add stock failed");
            }

            setLoading(false);
            return;
        }

        // ✅ Success
        toast.success("Stock added successfully ✅");
        setIsOpenAdd(false);
        fetchStocks();
    } catch (error) {
        console.log(error);
        toast.error("Server error, please try again");
    } finally {
        setLoading(false);
    }
};

    useEffect(() => {
        fetchStocks();
    }, [sortBy, upDownVar, search]);

    return (
        <div className={styles.mainStocks}>
            {/* {isOpenAdd && (
                <div className={styles.mainEdit}>
                    <div className={styles.sonEdit}>
                        <button
                            className={styles.cancelEdit}
                            onClick={() => setIsOpenAdd(false)}
                        >
                            &times;
                        </button>
                        <div className={styles.fatherInputsEdit}>
                            <label>Company Name:</label>
                            <input
                                ref={refcompany_Name}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="Company Name"
                            />
                            <label>Symbole:</label>
                            <input
                                ref={refsymbole}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="symbole"
                            />
                            <label>Purchase Price:</label>
                            <input
                                ref={refpurchase_Price}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="purchase_Price"
                            />
                            <label>Last Div</label>
                            <input
                                ref={reflastDiv}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="lastDiv"
                            />
                            <label>Industry</label>
                            <input
                                ref={refiNdustry}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="iNdustry"
                            />
                            <label>Market Cab</label>
                            <input
                                ref={refmarketCub}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="marketCub"
                            />
                            <label>Company Id</label>
                            <input
                                ref={refcompanyId}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="companyId"
                            />
                            <label>Total Stocks</label>
                            <input
                                ref={reftotalStocks}
                                className={styles.inputsEdit}
                                type="text"
                                placeholder="totalStocks"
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
            )} */}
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
                            <div className={styles.fieldEdit}>
                                <label style={{ display: "block" }}>
                                    Company Name
                                </label>
                                {/* <input
                                    ref={refcompany_Name}
                                    className={styles.inputsEdit}
                                    type="text"
                                    placeholder="Company Name"
                                /> */}
                                <select
                                style={{width:"81.4%"}}
                                    ref={refcompanyId}
                                    className={styles.inputsEdit}
                                >
                                    {companies.map((ele) => (
                                        <option key={ele.id} value={ele.id}>
                                            {ele.company_Name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className={styles.fieldEdit}>
                                <label>Symbol</label>
                                <input
                                    ref={refsymbole}
                                    className={styles.inputsEdit}
                                    type="text"
                                    placeholder="Symbol"
                                />
                            </div>

                            <div className={styles.fieldEdit}>
                                <label>Purchase Price</label>
                                <input
                                    ref={refpurchase_Price}
                                    className={styles.inputsEdit}
                                    type="text"
                                    placeholder="Purchase Price"
                                />
                            </div>

                            <div className={styles.fieldEdit}>
                                <label>Last Div</label>
                                <input
                                    ref={reflastDiv}
                                    className={styles.inputsEdit}
                                    type="text"
                                    placeholder="Last Div"
                                />
                            </div>

                            <div className={styles.fieldEdit}>
                                <label>Industry</label>
                                {/* <input
                                    ref={refiNdustry}
                                    className={styles.inputsEdit}
                                    type="text"
                                    placeholder="Industry"
                                /> */}
                                <select
                                    ref={refiNdustry}
                                    className={styles.inputsEdit}
                                    style={{ width: "82%" }}
                                >
                                    {companies.map((ele) => (
                                        <option
                                            key={ele.id}
                                            value={ele.industry}
                                        >
                                            {ele.industry}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className={styles.fieldEdit}>
                                <label>Market Cap</label>
                                <input
                                    ref={refmarketCub}
                                    className={styles.inputsEdit}
                                    type="text"
                                    placeholder="Market Cap"
                                />
                            </div>

                            {/* <div className={styles.fieldEdit}>
                                <label>Company ID</label>
                                <input
                                    ref={refcompanyId}
                                    className={styles.inputsEdit}
                                    type="text"
                                    placeholder="Company ID"
                                />
                            </div> */}

                            <div className={styles.fieldEdit}>
                                <label>Total Stocks</label>
                                <input
                                    ref={reftotalStocks}
                                    className={styles.inputsEdit}
                                    type="text"
                                    placeholder="Total Stocks"
                                />
                            </div>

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

            {/* <div className={styles.stocksNav}>
                <div className={styles.nameNav}>
                    <h1 className={styles.nameNav}>Stocks</h1>
                    <div className={styles.captionNav}>
                        Manage your stock portfolio
                    </div>
                </div>
                <button onClick={() => setIsOpenAdd(true)}>Add Stock</button>
                <button
                    onClick={() => {
                        navigate("/StocksCart");
                    }}
                >
                    Cart{" "}
                </button>
            </div> */}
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
            <div className={styles.bodyHome}>
                <div className={styles.welcomeStocks}>
                    <p>Available Stocks 📊</p>
                    <p>Browse and buy stocks from various companies</p>
                </div>
                <div
                    className={styles.dadStocksSearch}
                    style={{ position: "relative" }}
                >
                    <div className={styles.stocksSearch}>
                        <div className={styles.searchInput}>
                            <Search
                                size={20}
                                style={{
                                    position: "absolute",
                                    left: "38px",
                                    top: "25%",
                                    transform: "translateY(-50%)",
                                    color: "#888",
                                }}
                            />
                            <input
                                // type="text"
                                placeholder="Search by symbol or company name..."
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <div className={styles.sort}>
                            <span className={styles.labelSort}>Sort By:</span>
                            <select
                                onChange={(e) => setSortBy(e.target.value)}
                                name="Sort By"
                            >
                                <option value="Symbole">Symbol</option>
                                <option value="Purchase">Purchase Price</option>
                                <option value="MarketCub">Market Cap</option>
                            </select>
                            <div className={styles.sortType}>
                                {/* <p>ss</p> */}
                                <button
                                    onClick={() => {
                                        setUpDownVar(!upDownVar);
                                    }}
                                >
                                    {upDownVar ? (
                                        <span>⬆ Ascending</span>
                                    ) : (
                                        <span>⬇ Descending</span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className={styles.addStockBtn}>
                        <button
                            onClick={() => {
                                setIsOpenAdd(true);
                            }}
                        >
                            Add Stock
                        </button>
                    </div>
                </div>
            </div>

            <div className={styles.stocksTable}>
                <table>
                    <thead>
                        <tr>
                            <th style={{ textAlign: "left" }}>Symbol</th>
                            <th>Company</th>
                            <th>Purchase Price</th>
                            <th>Market Cap</th>
                            <th>Last Dividend</th>
                            <th>Actions</th>
                            <th>Counter</th>
                            <th>Buy</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stocks.map((s) => (
                            <tr key={s.id}>
                                <th>{s.symbole}</th>
                                <td>{s.company_Name}</td>
                                <td className={styles.priceTable}>
                                    ${s.purchase_Price}
                                </td>
                                <td>${s.marketCub}</td>
                                <td>${s.lastDiv}</td>
                                <td className={styles.editRemove}>
                                    <span
                                        className={styles.view}
                                        onClick={async () => {
                                            try {
                                                const token =
                                                    localStorage.getItem(
                                                        "token"
                                                    );

                                                // 1) جيب بيانات الشركة حسب الـ companyId
                                                const res = await fetch(
                                                    `http://stockhub.runasp.net/api/company/${s.companyId}`,
                                                    {
                                                        headers: {
                                                            Authorization: `Bearer ${token}`,
                                                        },
                                                    }
                                                );
                                                const companyData =
                                                    await res.json();
                                                const fullData = {
                                                    ...s,
                                                    ...companyData,
                                                };
                                                navigate("/ViewPage", {
                                                    state: fullData,
                                                });
                                            } catch (err) {
                                                console.log(
                                                    "Error loading company:",
                                                    err
                                                );
                                            }
                                        }}
                                    >
                                        <Eye size={24} />
                                    </span>

                                    {role == 2 && (
                                        <span className={styles.edit}>
                                            <Pencil size={24} />
                                        </span>
                                    )}
                                    {role == 2 && (
                                        <span
                                            onClick={() => {
                                                setIdDelete(s.id);
                                            }}
                                            className={styles.delete}
                                        >
                                            <Trash size={24} />
                                        </span>
                                    )}
                                </td>
                                <td>
                                    <div className={styles.buyControls}>
                                        <button
                                            onClick={() =>
                                                setNumOfStocks((prev) => ({
                                                    ...prev,
                                                    [s.symbole]: {
                                                        quantity:
                                                            (prev[s.symbole]
                                                                ?.quantity ||
                                                                0) + 1,
                                                        purchasePrice:
                                                            s.purchase_Price,
                                                    },
                                                }))
                                            }
                                        >
                                            +
                                        </button>

                                        <input
                                            // type="number"

                                            min="0"
                                            value={
                                                numOfStocks[s.symbole]
                                                    ?.quantity || 0
                                            } // رقم مباشر
                                            onChange={(e) => {
                                                const value =
                                                    parseInt(e.target.value) ||
                                                    0;
                                                setNumOfStocks((prev) => ({
                                                    ...prev,
                                                    [s.symbole]: {
                                                        quantity: value,
                                                        purchasePrice:
                                                            s.purchase_Price,
                                                    },
                                                }));
                                            }}
                                            style={{
                                                width: "60px",
                                                textAlign: "center",
                                                border: "solid 2px #009689",
                                                borderRadius: "5px",
                                            }}
                                        />

                                        <button
                                            onClick={() =>
                                                setNumOfStocks((prev) => ({
                                                    ...prev,
                                                    [s.symbole]: {
                                                        quantity:
                                                            prev[s.symbole]
                                                                ?.quantity > 0
                                                                ? prev[
                                                                      s.symbole
                                                                  ].quantity - 1
                                                                : 0,
                                                        purchasePrice:
                                                            prev[s.symbole]
                                                                ?.purchasePrice ||
                                                            s.purchase_Price,
                                                    },
                                                }))
                                            }
                                        >
                                            -
                                        </button>
                                    </div>
                                </td>
                                <td className={styles.addToCart}>
                                    <button
                                        onClick={() =>
                                            handleAddSingleStock(s.symbole)
                                        }
                                        className={styles.addSingleBtn} // لو بدك ستايل
                                        style={{ marginLeft: "8px" }}
                                    >
                                        Add To Cart
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {/* <div className={styles.addbtn}>
                    <button
                        type="button"
                        onClick={() => {
                            if (role === "Guest") {
                                toast.error("You must signin");
                            } else {
                                const existingStocks =
                                    JSON.parse(
                                        localStorage.getItem("stocksCart")
                                    ) || {};

                                const updatedStocks = { ...existingStocks };

                                Object.entries(numOfStocks).forEach(
                                    ([symbol, data]) => {
                                        if (updatedStocks[symbol]) {
                                            updatedStocks[symbol].quantity +=
                                                data.quantity;
                                        } else {
                                            updatedStocks[symbol] = data;
                                        }
                                    }
                                );

                                localStorage.setItem(
                                    "stocksCart",
                                    JSON.stringify(updatedStocks)
                                );

                                toast.success("Stocks added successfully!");
                                setNumOfStocks({});
                            }
                        }}
                    >
                        + Add Stock
                    </button>
                </div> */}
            </div>
        </div>
    );
};

export default Stocks;
