import React from "react";
import Head from "next/head"
import StockGraph from "../../../components/StockGraph";

const StockPage = async ({ params }) => {
    const { symbol } = await params;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/stock/${symbol}/prices?days=1&type=INTRADAY&limit=1`, { cache: "no-store" })
    if (!res.ok) {
        return (
            <div>
                <h1 className="text-xl font-bold">Error Loading {symbol}</h1>
            </div>
        )
    }

    const data = await res.json();

    return (
        <>

            <Head>
                <title>{symbol} Stock Details</title>
                <meta

                    name="keywords"
                    content={`${symbol}, stock, share price, stock market`}
                />

                <meta

                    name="description"
                    content={`Live Stock data and chart for ${symbol}`}
                />
            </Head>

            <main className="p-6">
                <h1 className="text-2xl md:text-3xl text-gray-500  mb-4 font-bold">{symbol} Stock Details</h1>
                <StockGraph data={data}/>
            </main>

        </>
    )
}

export default StockPage

