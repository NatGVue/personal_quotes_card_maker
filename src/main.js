import { StorageService } from './services/StorageService.js';
import { ExportService } from './services/ExportService.js';
import { ThemeEngine } from './services/ThemeEngine.js';
import { renderApp } from './app.js';

// Initialize services
window.storage = new StorageService();
window.exporter = new ExportService();
window.themes = new ThemeEngine();

// Mount the app
renderApp();
