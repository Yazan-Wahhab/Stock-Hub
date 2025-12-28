import { useLocation, useNavigate } from "react-router-dom";
import styles from "./ViewPage.module.css";
import photo from "../photo/00015LightWallpaper.jpg";
import { useEffect, useState } from "react";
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
    DollarSign,
} from "lucide-react";
const ViewPage = () => {
    const [comment, setComment] = useState([]);
    const [stockData, setStockData] = useState();
    const { state: company } = useLocation();
    const idCompanyToView = company?.company_Name;
    const role = localStorage.getItem("role");
    const navigate = useNavigate();

    console.log("View data = ", company);

    const fetchResult = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(
                `http://stockhub.runasp.net/api/company/full/all`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            const data = await res.json();
            const stock = data.find(
                (user) => user.company_Name === idCompanyToView
            );
            setStockData(stock);
        } catch (err) {
            console.log("Error loading stocks:", err);
        }
    };
    const fetchComment = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`http://stockhub.runasp.net/api/Comment`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            const commentsCompany = data.filter(
                (c) => c.company_Name === idCompanyToView
            );
            setComment(commentsCompany);
        } catch (err) {
            console.log("Error loading comments:", err);
        }
    };

    useEffect(() => {
        fetchComment();
        fetchResult();
    }, []);
    if (!company) return <div>No data found</div>;
    return (
        <div className={styles.fatherViewPage}>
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
            <div
                className={styles.sonViewPage}
                style={{
                    backgroundImage: company.image2Url
                        ? `url(http://stockhub.runasp.net${company.image2Url})`
                        : `url(${photo})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className={styles.divImg}>
                    <img
                        className={styles.imgView}
                        src={
                            company.image1Url
                                ? `http://stockhub.runasp.net${company.image1Url}`
                                : photo
                        }
                        alt="There is no picture"
                    />
                </div>
                <div className={styles.rightSideView}>
                    <p className={styles.indestryView}>{company.industry}</p>
                    <p className={styles.nameView}>
                        {company.company_Name}{" "}
                        <span>{stockData?.stocks?.[0]?.symbole}</span>
                        {/* <span>
                            {stockData.stocks?.[0]?.symbole || "No Symbol"}
                        </span> */}
                    </p>
                </div>
            </div>
            <div className={styles.dataViewPage}>
                <div
                    style={{
                        background:
                            "linear-gradient(to right, #00b7a4, #00a293)",
                    }}
                    className={styles.containerView}
                >
                    <div className={styles.dataViewTop}>
                        <p>
                            <DollarSign
                                size={25}
                                color="white"
                                style={{ backgroundColor: "#33c1b2" }}
                            />
                        </p>
                        <p className={styles.dataViewTopValue}>Total Value</p>
                    </div>
                    <p>${stockData?.stocks?.[0]?.purchase_Price} </p>
                </div>
                <div
                    style={{
                        background:
                            "linear-gradient(to right, #00ba7b, #00a06a)",
                    }}
                    className={styles.containerView}
                >
                    <div className={styles.dataViewTop}>
                        <p>
                            <TrendingUp
                                size={25}
                                color="white"
                                style={{ backgroundColor: "#33c292" }}
                            />
                        </p>
                        <p className={styles.dataViewTopValue}>
                            Total Dividends
                        </p>
                    </div>
                    <p>${stockData?.stocks?.[0]?.marketCub}</p>
                </div>
                <div
                    style={{
                        background:
                            "linear-gradient(to right, #00b4d7, #00a3c8)",
                    }}
                    className={styles.containerView}
                >
                    <div className={styles.dataViewTop}>
                        <p>
                            <Briefcase
                                size={25}
                                color="white"
                                style={{ backgroundColor: "#33c0dd" }}
                            />
                        </p>
                        <p className={styles.dataViewTopValue}>Holdings</p>
                    </div>
                    <p>{stockData?.stocks?.[0]?.totalStocks}</p>
                </div>
                <div
                    style={{
                        background:
                            "linear-gradient(to right, #78ca00, #69b400)",
                    }}
                    className={styles.containerView}
                >
                    <div className={styles.dataViewTop}>
                        <p>
                            <Briefcase
                                size={25}
                                color="white"
                                style={{ backgroundColor: "#91d133" }}
                            />
                        </p>
                        <p className={styles.dataViewTopValue}>Holdings</p>
                    </div>
                    <p>{stockData?.stocks?.[0]?.availableStocks}</p>
                </div>
            </div>
            <div className={styles.aboutView}>
                <div className={styles.topAboutView}>About the Company</div>
                <div className={styles.buttomAboutView}>
                    A leading company in software development and cloud
                    services. Offers Windows OS, Office suite, Azure cloud
                    services, and enterprise solutions. Considered one of the
                    strongest technology companies globally.
                </div>
            </div>
        </div>
    );
};

export default ViewPage;

{
    /* <p className={styles.availableStocks}>
                        available Stocks:
                        <span>{company.availableStocks}</span> stocks
                    </p>

                    <p className={styles.totalStocks}>
                        total Stocks:
                        <span>{company.totalStocks}</span> stocks
                    </p>

                    <p className={styles.cup}>
                        marketcap:
                        <span>{stockData?.stocks?.[0]?.marketCub}</span>$ $
                    </p> */
}

// {
//     comment.slice(-2).map((c) => (
//         <p className={styles.commentView} key={c.company_Name}>
//             {c.content}
//         </p>
//     ));
// }

//  <p className={styles.PurchasePrice}>
//      Purchase Price:
//      <span>{stockData?.stocks?.[0]?.purchase_Price}</span>$
//  </p>;
