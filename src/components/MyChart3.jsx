import React from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div
                style={{
                    backgroundColor: "#fff",
                    border: "1px solid #ccc",
                    padding: "10px",
                    borderRadius: "4px",
                    textAlign: "center",
                }}
            >
                <p className="label" style={{ margin: 0, fontWeight: "bold" }}>
                    {label}
                </p>
                <p
                    className="price"
                    style={{ margin: "5px 0 0 0", color: "#00bcd4" }}
                >
                    price : {payload[0].value}
                </p>
            </div>
        );
    }
    return null;
};

const MyChart3 = ({ dateChange }) => {
    const priceData = dateChange.map((ele) => ({
        date: ele.timestamp,
        price: ele.purchase_Price,
    }));

    return (
        <div
            style={{
                width: "100%",
                height: 350,
                display: "flex",
                gap: "20px",
                flexDirection: "column",
            }}
        >
            <div
                style={{
                    marginLeft: "20px",
                    fontSize: "large",
                    fontWeight: "bold",
                }}
            >
                Price History Chart
            </div>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={priceData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="4 4" />
                    <XAxis dataKey="date" interval={0} />
                    <YAxis />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                        type="monotone"
                        dataKey="price"
                        stroke="#00bcd4"
                        strokeWidth={2}
                        dot={{ r: 6, fill: "#00bcd4", strokeWidth: 2 }}
                        activeDot={{ r: 8 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default MyChart3;
