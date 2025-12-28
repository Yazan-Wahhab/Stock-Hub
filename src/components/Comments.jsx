import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import styles from "./Comments.module.css";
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
const Comments = () => {
    const refId = useRef();
    const refTitle = useRef();
    const refContent = useRef();
    const role = localStorage.getItem("role");
    const navigate = useNavigate();
    const [comments, setComments] = useState([]);
    const [company, setCompany] = useState();
    const [change, setChange] = useState();
    const fetchComment = async () => {
        const token = localStorage.getItem("token");
        const data = {
            title: refTitle.current.value,
            content: refContent.current.value,
        };

        try {
            const response = await fetch(
                `http://stockhub.runasp.net/api/Comment/${refId.current.value}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(data),
                }
            );

            if (!response.ok) {
                toast.error("Failed to add comment");
                return;
            }

            toast.success("Comment added successfully!");
            fetchComments();

        } catch (error) {
            console.log("failed", error);
            toast.error("Request failed");
        }
    };
    const fetchComments = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`http://stockhub.runasp.net/api/Comment`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = await res.json();
        setComments(data.reverse());
            // const stock = data.find(
            //     (user) => user.company_Name === idCompanyToView
            // );
            // setStockData(stock);
        } catch (err) {
            console.log("Error loading stocks:", err);
        }
    };
    const fetchCompany = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(
                `http://stockhub.runasp.net/api/company/${change}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            const data = await res.json();
            setCompany(data);
            // const stock = data.find(
            //     (user) => user.company_Name === idCompanyToView
            // );
            // setStockData(stock);
        } catch (err) {
            console.log("Error loading stocks:", err);
        }
    };
    useEffect(() => {
        fetchComments();
    }, []);
    return (
        <div className={styles.fatherComments}>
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
            <div className={styles.bodyComments}>
                <div className={styles.welcomeComments}>
                    <p>Comments & Ratings 💬</p>
                    <p>Share your opinion and read other investors' reviews</p>
                </div>
                <div className={styles.inputsComments}>
                    <p className={styles.nameInputComments}>Add New Comment</p>
                    <div className={styles.inputsCommentsSubmit}>
                        <div className={styles.firstInputDiv}>
                            <label>Select Company</label>
                            <input
                                ref={refId}
                                type="text"
                                placeholder="StockId"
                            />
                        </div>
                        <div className={styles.secondInputDiv}>
                            <label>Title</label>
                            <input
                                ref={refTitle}
                                type="text"
                                placeholder="Write your title here..."
                            />
                        </div>
                        <div className={styles.thirdInputDiv}>
                            <label>Comment</label>
                            <textarea
                                ref={refContent}
                                type="text"
                                placeholder="Write your comment here...."
                            />
                        </div>
                        <button onClick={fetchComment}>
                            <Send size={20} color="white" />
                            Share Comment
                        </button>
                    </div>
                </div>
                <div className={styles.userComments}>
                    <p className={styles.allCaption}>All Comments</p>
                    {comments.map((ele) => (
                        <div className={styles.mainComment} data-aos="fade-up"
                        data-aos-duration="200">
                            <div className={styles.commentsDivs}>
                                <div className={styles.leftSideComments}>
                                    <p >
                                    {ele.createBy[0]}
                                </p>
                                </div>
                                <div className={styles.rightSideComments}>
                                    <p className={styles.nameComment}>
                                        {ele.createBy}
                                    </p>
                                    <p className={styles.dateComment}>
                                        {ele.creatDate.slice(0, 10)}
                                    </p>
                                    <p className={styles.contentComment}>
                                        {ele.content}
                                    </p>
                                </div>
                            </div>
                            <hr />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Comments;
