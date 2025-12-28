import React from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const SimpleBarChart = ({ topPrice }) => {
    if (!topPrice || topPrice.length === 0) {
        return <p>Loading chart...</p>;
    }
    const data = topPrice.slice(0, 4).map((item) => ({
        name: item.company_Name,
        price: item.purchase_Price,
    }));
    return (
        <div style={{ width: "100%", height: 350 }}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    margin={{
                        top: 20,
                        right: 30,
                        left: 20,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <YAxis />

                    <XAxis dataKey="name" />
                    <Tooltip />
                    <Bar
                        dataKey="price"
                        fill="#00bcd4"
                        radius={[12, 12, 0, 0]}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SimpleBarChart;
