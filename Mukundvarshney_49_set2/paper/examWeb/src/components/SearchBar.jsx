import React from 'react'


export default function SearchBar({ value, onChange, onSearch }) {
return (
<div className="flex items-center gap-3">
<input
className="flex-grow h-14 rounded-xl px-5 text-gray-800 shadow-inner bg-white border border-gray-200 focus:ring-2 focus:ring-gray-300"
placeholder="Search emojis..."
value={value}
onChange={(e) => onChange(e.target.value)}
onKeyDown={(e) => {
if (e.key === 'Enter') onSearch()
}}
/>


<button
onClick={onSearch}
className="h-12 w-12 rounded-md bg-gray-900 text-white flex items-center justify-center shadow-md"
aria-label="Search"
>
<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
<path fillRule="evenodd" d="M8 4a4 4 0 104 4 4 4 0 00-4-4zM2 8a6 6 0 1110.293 4.707l3.85 3.85a1 1 0 01-1.414 1.414l-3.85-3.85A6 6 0 012 8z" clipRule="evenodd" />
</svg>
</button>
</div>
)
}