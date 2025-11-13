import React from 'react'


function makeTagsFromTitle(title) {
// simple heuristic: split words and use first 3 unique lowercase words as tags
if (!title) return []
const words = title
.replace(/[^a-zA-Z0-9\s]/g, '')
.split(/\s+/)
.map((w) => w.toLowerCase())
const uniq = [...new Set(words)].slice(0, 3)
return uniq
}


export default function EmojiCard({ title, image }) {
const tags = makeTagsFromTitle(title)
return (
<div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200">
<div className="flex justify-center mb-4">
<img src={image} alt={title} className="h-16 w-16 object-contain" />
</div>
<h3 className="text-center font-semibold text-lg text-gray-800 mb-2 truncate">{title}</h3>
<p className="text-center text-sm text-gray-500">{tags.join(', ')}</p>
</div>
)
}