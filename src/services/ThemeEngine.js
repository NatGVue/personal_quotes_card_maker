export class ThemeEngine {
    constructor() {
        this.gradients = [
            { name: 'Dawn', class: 'bg-gradient-to-br from-amber-300 to-orange-500' },
            { name: 'Midnight', class: 'bg-gradient-to-br from-slate-900 to-slate-700' },
            { name: 'Eucalyptus', class: 'bg-gradient-to-br from-emerald-400 to-teal-600' },
            { name: 'Ocean', class: 'bg-gradient-to-br from-blue-400 to-blue-600' },
            { name: 'Sunset', class: 'bg-gradient-to-br from-pink-500 to-orange-400' },
            { name: 'Forest', class: 'bg-gradient-to-br from-green-600 to-emerald-800' },
            { name: 'Lavender', class: 'bg-gradient-to-br from-purple-400 to-pink-500' },
            { name: 'Rose Gold', class: 'bg-gradient-to-br from-yellow-200 to-pink-300' }
        ];
    }

    getGradients() {
        return this.gradients;
    }

    getGradientByName(name) {
        return this.gradients.find(g => g.name.toLowerCase() === name.toLowerCase());
    }
}
