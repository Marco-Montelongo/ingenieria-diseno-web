export function pdfField(field, value = "") {
    const values = Array.isArray(value) ? value : value ? [value] : [];

    return `
        <div class="pdf-field">
            <label class="image-label">${field.label}</label>
            <p>${field.help}</p>
            <div class="previews">
                    ${values.length 
                    ? values.map((_, index) => `
                        <iframe 
                            class="preview-pdf" 
                            data-pdf-key="${field.key}" 
                            data-pdf-index="${index}"
                        ></iframe>
                    `).join('')
                        : `<div class="preview-placeholder"></div>`}
            </div>
            <input 
                type="file"
                data-key="${field.key}"
                accept="application/pdf"
                multiple
                class="pdf-input"
            />
        </div>
    `;
}

