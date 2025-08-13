import SearchBar from '../components/SearchBar'
export default function Home() {
  return (
    <main className="p-6 bg-[#292e3f]">
      <h1 className="text-2xl md:text-5xl text-gray-500 font-bold mb-4">Stock Search</h1>
      <SearchBar/>
    </main>
  );
}
