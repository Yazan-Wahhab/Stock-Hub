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
const priceData = [
    { date: "Jan 1", price: 152 },
    { date: "Jan 8", price: 155 },
    { date: "Jan 15", price: 148 },
    { date: "Jan 22", price: 158 },
    { date: "Feb 1", price: 153 },
];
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

const MyChart2 = () => {
    return (
        <div style={{ width: "100%", height: 350 }}>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={priceData}
                    margin={{
                        top: 20,
                        right: 30,
                        left: 20,
                        bottom: 5,
                    }}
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

export default MyChart2;
