import React, { useEffect, useState } from "react";

const MemeGrid = () => {
  const [memes, setMemes] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch memes from the API
  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setMemes(data.data.memes);
        }
      })
      .catch((err) => console.error("Error fetching memes:", err));
  }, []);

  // Filter memes based on input text
  const filteredMemes = memes.filter((meme) =>
    meme.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-6">Meme Gallery 😆</h1>

      {/* Search box */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search memes..."
          className="border border-gray-300 rounded-l-lg px-4 py-2 w-64 focus:outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700">
          🔍
        </button>
      </div>

      {/* Meme Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredMemes.map((meme) => (
          <div
            key={meme.id}
            className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={meme.url}
              alt={meme.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{meme.name}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemeGrid;