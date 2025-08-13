"use client"
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
const SearchBar = () => {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState([]);
    const [loading, setLoading] = useState(false);
    const [favorites, setFavorites] = useState([]);
    const router = useRouter()


    useEffect(() => {
        const saved = localStorage.getItem('favorites')
        if (saved) {
            setFavorites(JSON.parse(saved))
        }
    }, [])

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])

    const addToFav = (stock) => {
        if (favorites.find(favs => favs.symbol === stock.symbol)) return

        const updatedFavs = [...favorites, stock];
        setFavorites(updatedFavs);
        alert(`${stock.symbol} added to favorites..`);
        setQuery('')
        
    }

    const handleSearch = async (e) => {
        const value = e.target.value
        setQuery(value)

        if (value.length > 1) {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/search?keyword=${query}&length=10`)
                const data = await res.json();
                setResult(data || [])
                console.log(result)
            } catch (error) {
                console.log(error)
                setResult([])
            }
        }
    }
    console.log("This is output", query)

    const handleSelect = (symbol) => {
        setLoading(true)
        router.push(`/stock/${symbol}`)
    }



    return (
        <div className="relative w-full max-w-md mx-auto">
            <div className='relative'>
            <input
                type="text"
                disabled={loading}
                placeholder='Search Stock'
                className="w-full text-xl md:text-2xl md:px-4 px-2 py-1 md:py-2 bg-[#242838] text-gray-400 rounded-md"
                value={query}
                onChange={handleSearch}
            />

            {loading && (
                <div className='absolute inset-0 bg-[#242838] bg-opacity-50 flex items-center justify-center text-gray-400 text-lg z-20'>
                    <h1>Loading Stock graph...</h1>
                </div>
            )}
            </div>

            {query.length > 0 && (
                <ul className="absolute left-0 right-0 bg-[#242838] border border-gray-50 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto z-10">
                    {result.length > 0 ? (
                        result.map((stock, index) => (
                            <li
                                className="flex justify-between items-center px-4 py-2 hover:bg-blue-100 text-gray-500 cursor-pointer transition"
                                onClick={() => handleSelect(stock.symbol)}
                                key={index}
                            >
                                <p>{stock.company}{" "}
                                    <span className="text-blue-500">{stock.symbol}</span></p>
                                <button onClick={(e) => {
                                    e.stopPropagation();
                                    addToFav(stock)
                                }} className='text-yellow-400 cursor-pointer'>⭐ Save</button>
                            </li>
                        ))
                    ) : (
                        <li className="px-4 py-2 text-gray-500">No stocks found</li>
                    )}
                </ul>
            )}

            <div className="mt-10">
                <h2 className="text-2xl font-semibold text-gray-300">Favorites</h2>
                {favorites.length === 0 && (
                    <p className="text-gray-500">No favorites yet</p>
                )}
                <ul>
                    {favorites.map((stock, index) => (
                        <li
                            key={index}
                            className="cursor-pointer my-1.5 md:my-2 text-blue-400 hover:underline"
                            onClick={()=>handleSelect(stock.symbol)}
                        >
                            {stock.company} ({stock.symbol})
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default SearchBar
