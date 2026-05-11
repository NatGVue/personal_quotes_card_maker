import { generateId } from '../utils/helpers.js';

export function Creator() {
    let currentStyle = {
        gradient: 'bg-gradient-to-br from-purple-500 to-pink-500',
        font: 'font-sans',
        align: 'text-center'
    };

    const gradients = [
        { name: 'Dawn', class: 'bg-gradient-to-br from-amber-300 to-orange-500' },
        { name: 'Midnight', class: 'bg-gradient-to-br from-slate-900 to-slate-700' },
        { name: 'Eucalyptus', class: 'bg-gradient-to-br from-emerald-400 to-teal-600' },
        { name: 'Ocean', class: 'bg-gradient-to-br from-blue-400 to-blue-600' },
        { name: 'Sunset', class: 'bg-gradient-to-br from-pink-500 to-orange-400' },
        { name: 'Forest', class: 'bg-gradient-to-br from-green-600 to-emerald-800' },
        { name: 'Lavender', class: 'bg-gradient-to-br from-purple-400 to-pink-500' },
        { name: 'Rose Gold', class: 'bg-gradient-to-br from-yellow-200 to-pink-300' }
    ];

    return `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <!-- Input Panel -->
            <div class="glassmorphism p-8 rounded-2xl">
                <h2 class="text-2xl font-bold text-gray-800 mb-6">Create Your Card</h2>
                
                <!-- Text Input -->
                <div class="mb-6">
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Your Affirmation</label>
                    <textarea id="affirmation-text" placeholder="Write a positive affirmation or quote..." 
                              class="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none resize-none" 
                              rows="6"></textarea>
                </div>

                <!-- Author Input -->
                <div class="mb-6">
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Author / Source</label>
                    <input id="author-name" type="text" placeholder="Your name or source..." 
                           class="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none" />
                </div>

                <!-- Gradient Selector -->
                <div class="mb-6">
                    <label class="block text-sm font-semibold text-gray-700 mb-3">Color Palette</label>
                    <div class="grid grid-cols-2 gap-3">
                        ${gradients.map(g => `
                            <button class="gradient-btn p-3 rounded-lg font-semibold text-white text-sm hover:shadow-lg transition ${g.class} ${currentStyle.gradient === g.class ? 'ring-4 ring-gray-400' : ''}"
                                    data-gradient="${g.class}">
                                ${g.name}
                            </button>
                        `).join('')}
                    </div>
                </div>

                <!-- Font Toggle -->
                <div class="mb-6 flex gap-3">
                    <button class="font-btn flex-1 py-3 rounded-lg font-semibold border-2 ${currentStyle.font === 'font-sans' ? 'bg-purple-100 border-purple-500' : 'border-gray-300'}" 
                            data-font="font-sans">
                        Sans Serif
                    </button>
                    <button class="font-btn flex-1 py-3 rounded-lg font-semibold border-2 ${currentStyle.font === 'font-serif' ? 'bg-purple-100 border-purple-500' : 'border-gray-300'}" 
                            data-font="font-serif">
                        Serif
                    </button>
                </div>

                <!-- Text Alignment -->
                <div class="mb-6 flex gap-3">
                    ${['text-left', 'text-center', 'text-right'].map(align => `
                        <button class="align-btn flex-1 py-3 rounded-lg font-semibold border-2 ${currentStyle.align === align ? 'bg-purple-100 border-purple-500' : 'border-gray-300'}" 
                                data-align="${align}">
                            ${align === 'text-left' ? '⬅️' : align === 'text-center' ? '⬇️' : '➡️'}
                        </button>
                    `).join('')}
                </div>

                <!-- Action Buttons -->
                <div class="flex gap-3">
                    <button id="save-btn" class="btn-primary flex-1 text-white py-3 rounded-lg font-semibold">
                        💾 Save to Vault
                    </button>
                    <button id="copy-btn" class="btn-secondary flex-1 py-3 rounded-lg font-semibold">
                        📋 Copy Text
                    </button>
                </div>
            </div>

            <!-- Preview Panel -->
            <div class="flex justify-center items-start">
                <div id="card-preview" class="card-preview ${currentStyle.gradient} p-8 flex flex-col justify-center items-center">
                    <p id="preview-text" class="text-white text-2xl leading-relaxed ${currentStyle.font} ${currentStyle.align}">
                        Write your affirmation to see the preview...
                    </p>
                    <p id="preview-author" class="text-white text-sm mt-8 opacity-75">
                        — Self
                    </p>
                </div>
            </div>
        </div>
    `;
}
