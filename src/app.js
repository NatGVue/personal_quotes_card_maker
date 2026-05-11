import { Creator } from './components/Creator.js';
import { Gallery } from './components/Gallery.js';

let isGalleryOpen = false;

export function renderApp() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="min-h-screen p-6">
            <!-- Header -->
            <header class="mb-12">
                <div class="max-w-6xl mx-auto flex justify-between items-center">
                    <div>
                        <h1 class="text-5xl font-bold text-gray-800 mb-2">Lumina Quotes</h1>
                        <p class="text-gray-600">Create personal affirmation cards to brighten your day</p>
                    </div>
                    <button id="toggleGallery" class="btn-primary text-white px-6 py-3 rounded-lg font-semibold">
                        📖 View Vault
                    </button>
                </div>
            </header>

            <!-- Main Content -->
            <div class="max-w-6xl mx-auto">
                <!-- Creator Section -->
                <div id="creator-section">
                    ${Creator()}
                </div>

                <!-- Gallery Section (Hidden by default) -->
                <div id="gallery-section" class="hidden">
                    ${Gallery()}
                </div>
            </div>
        </div>
    `;

    // Event listeners
    document.getElementById('toggleGallery').addEventListener('click', () => {
        isGalleryOpen = !isGalleryOpen;
        document.getElementById('creator-section').classList.toggle('hidden');
        document.getElementById('gallery-section').classList.toggle('hidden');
        document.getElementById('toggleGallery').textContent = isGalleryOpen ? '✏️ Create New' : '📖 View Vault';
    });

    // Initialize creator component
    Creator();
}

export function updateGallery() {
    document.getElementById('gallery-section').innerHTML = Gallery();
    attachGalleryListeners();
}

function attachGalleryListeners() {
    // Delete button listeners
    document.querySelectorAll('[data-delete]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.delete;
            if (confirm('Delete this affirmation?')) {
                window.storage.deleteQuote(id);
                updateGallery();
            }
        });
    });

    // Download button listeners
    document.querySelectorAll('[data-download]').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = e.target.dataset.download;
            const quote = window.storage.getQuotes().find(q => q.id === id);
            if (quote) {
                await window.exporter.downloadCard(id, quote);
            }
        });
    });
}
