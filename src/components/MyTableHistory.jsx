import React, { useEffect, useRef, useState } from "react";
import styles from "./MyTableHistory.module.css";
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
// import toast from "react-hot-toast";
const MyTableHistory = ({ dateChange, fetchData }) => {
    const [idDelete, setIdDelete] = useState(null);
const role=localStorage.getItem("role");
    const Delete = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(
                `http://stockhub.runasp.net/api/StockChange/${idDelete}`,
                {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            fetchData();
        } catch (err) {
            console.log(err);
        }
    };
    useEffect(() => {
        if (idDelete !== null) {
            Delete();
        }
    }, [idDelete]);
    return (
        <div className={styles.fatherOfTable}>
            <table className={styles.tableHistory}>
                <thead className={styles.theadHistory}>
                    <tr>
                        <th>Date</th>
                        <th>Price</th>
                        <th>Volume</th>
                        <th>Source</th>
                    </tr>
                </thead>
                <tbody className={styles.tbodyHistory}>
                    {dateChange.map((ele) => (
                        <tr key={ele.id}>
                            <th>{ele.timestamp}</th>
                            <td className={styles.priceHistoryTable}>
                                {ele.purchase_Price}
                            </td>
                            <td className={styles.priceHistoryTable}>
                                {ele.volume}
                            </td>
                            <td className={styles.priceHistoryTable}>
                                {ele.source}
                            </td>
                            {role=="2"&&(<td className={styles.priceHistoryDelete}>
                                <button
                                    onClick={() => {
                                        setIdDelete(ele.id);
                                    }}
                                >
                                    Delete
                                </button>
                            </td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default MyTableHistory;
