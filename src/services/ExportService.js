export class ExportService {
    async downloadCard(id, quote) {
        try {
            // Create a temporary container for rendering
            const container = document.createElement('div');
            container.className = `${quote.style.gradient} w-96 h-screen p-8 flex flex-col justify-center items-center`;
            container.style.position = 'fixed';
            container.style.left = '-9999px';
            container.style.top = '-9999px';
            
            container.innerHTML = `
                <p class="text-white text-2xl leading-relaxed ${quote.style.font} ${quote.style.align} text-center">
                    ${quote.text}
                </p>
                <p class="text-white text-sm mt-8 opacity-75">
                    — ${quote.author}
                </p>
            `;

            document.body.appendChild(container);

            const canvas = await html2canvas(container, {
                backgroundColor: null,
                scale: 2,
            });

            document.body.removeChild(container);

            const link = document.createElement('a');
            link.href = canvas.toDataURL('image/png');
            link.download = `lumina-quote-${id}.png`;
            link.click();
        } catch (error) {
            console.error('Failed to download card:', error);
            alert('Failed to download card. Please try again.');
        }
    }
}
