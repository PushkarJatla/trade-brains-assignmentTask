"use client"
import React, { useEffect, useState } from 'react'
import Marquee from 'react-fast-marquee'

const TickerBar = () => {
    const [movers, setMovers] = useState([])
    useEffect(() => {
        fetchMovers();
        const interval = setInterval(fetchMovers, 60000)
        return clearInterval(interval)
    }, [])
    const fetchMovers = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/index/NIFTY/movers/`, { cache: "no-store" });
            const data = await res.json();
            const allMovers = [...data.gainers.map(s => ({ ...s, type: "gainer" })),
            ...data.losers.map(s => ({ ...s, type: "loser" })),
            ...data.volume_movers.map(s => ({ ...s, type: "volume" })),

            ]
            setMovers(allMovers)
        } catch (error) {
            console.log("Error Fetching Movers", error)
        }
    }
    return (
        <div className='bg-black text-white overflow-hidden whitespace-nowrap p-1 md:p-2 w-full'>
            <Marquee speed={40} pauseOnHover gradient={false}>
                {movers.map((stock, index) => (
                    <span
                        className={`mx-6 ${stock.percent >= 0 ? "text-green-400" : "text-red-400"}`}
                        key={index}
                    >
                        <strong>{stock.symbol}</strong> ₹{stock.close.toFixed(2)}{" "}
                        {stock.percent >= 0 ? "▲" : "▼"} {stock.percent.toFixed(2)}%
                    </span>
                ))}
            </Marquee>

        </div>
    )
}

export default TickerBar
