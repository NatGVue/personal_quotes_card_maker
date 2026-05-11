export class StorageService {
    constructor() {
        this.storageKey = 'lumina_quotes';
    }

    getQuotes() {
        try {
            const data = localStorage.getItem(this.storageKey);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Failed to retrieve quotes:', error);
            return [];
        }
    }

    saveQuote(quote) {
        try {
            const quotes = this.getQuotes();
            quotes.push(quote);
            localStorage.setItem(this.storageKey, JSON.stringify(quotes));
            return true;
        } catch (error) {
            console.error('Failed to save quote:', error);
            return false;
        }
    }

    deleteQuote(id) {
        try {
            const quotes = this.getQuotes().filter(q => q.id !== id);
            localStorage.setItem(this.storageKey, JSON.stringify(quotes));
            return true;
        } catch (error) {
            console.error('Failed to delete quote:', error);
            return false;
        }
    }

    clearAll() {
        try {
            localStorage.removeItem(this.storageKey);
            return true;
        } catch (error) {
            console.error('Failed to clear storage:', error);
            return false;
        }
    }
}
