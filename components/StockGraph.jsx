"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    Legend,
} from "recharts";

const StockGraph = ({ data }) => {
    const chartData = data.map((item) => ({
        time: new Date(item.date).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        }),
        price: item.close,
        open: item.open,
    }));
    console.log(chartData)

    return (
        <div className="w-full h-[400px] bg-gray-900 p-6 rounded-lg shadow-lg">
            <h2 className="text-gray-50 font-semibold mb-4">📈 Stock Price Trend</h2>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={chartData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="time" stroke="#9CA3AF" />
                    <YAxis domain={["auto", "auto"]} stroke="#9CA3AF" />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: "#1F2937",
                            border: "none",
                            borderRadius: "8px",
                            color: "#fff",
                        }}
                        labelStyle={{ color: "#FBBF24" }}
                    />
                    <Legend wrapperStyle={{ color: "#fff" }} />
                    <Line type="monotone" dataKey="open" stroke="#10B981" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="price" stroke="#3B82F6" strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default StockGraph;
