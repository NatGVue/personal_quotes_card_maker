export function Gallery() {
    const quotes = window.storage.getQuotes();

    if (quotes.length === 0) {
        return `
            <div class="text-center py-12">
                <p class="text-2xl text-gray-600">Your vault is empty. Create your first affirmation! ✨</p>
            </div>
        `;
    }

    return `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${quotes.map(quote => `
                <div class="card-preview ${quote.style.gradient} p-6 flex flex-col justify-center relative group">
                    <p class="text-white text-lg leading-relaxed ${quote.style.font} ${quote.style.align}">
                        ${quote.text}
                    </p>
                    <p class="text-white text-sm mt-6 opacity-75">
                        — ${quote.author}
                    </p>
                    
                    <!-- Action Overlay -->
                    <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex gap-2 justify-center items-center rounded-lg transition">
                        <button data-download="${quote.id}" class="icon-button bg-white text-gray-800 rounded-full hover:bg-gray-200" title="Download">
                            ⬇️
                        </button>
                        <button data-delete="${quote.id}" class="icon-button bg-red-500 text-white rounded-full hover:bg-red-600" title="Delete">
                            🗑️
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}
