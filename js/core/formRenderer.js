/**
 * Motor genérico de renderizado de formularios
 * ------------------------------------------------------------------
 * Este módulo se encarga de renderizar formularios dinámicos a 
 * partir de una definición declarativa (formDef).
 *
 * Es parte del núcleo del sistema (core) y no contiene lógica 
 * específica de ningún formulario en particular.
 * 
 * Depende de:
 * - projectStore.js:   capa de persistencia que gestiona la 
 *                      recuperación de datos previamente almacenados 
 *                      del formulario.
 * - renderField.js:    renderizador de campos individuales del 
 *                      formulario, responsable de transformar una 
 *                      definición de campo en HTML.
 * - initTextCounters.js: modifica los contadores.
 */

import { renderField } from "./renderField.js";
import { bindFormActions } from "./formActions.js";
import { initTextCounters } from "./initTextCounters.js";


/**
 * Renderiza un formulario completo dentro de un contenedor del DOM.
 *
 * @export
 * @function renderForm
 * @param {string} containerId  - ID del elemento del DOM donde se 
 *                                inyectará el formulario.
 * @param {Object} formDef      - Definición estructural del 
 *                                formulario.
 * @returns {NULL|string}       - HTML del campo renderizado.
 */
export function renderForm(containerId, formDef) {
    const container = document.getElementById(containerId);

    if (!container) return;

    if (!window.PROJECT_STATE.data.formularios[formDef.id]) {
        window.PROJECT_STATE.data.formularios[formDef.id] = {};
    }

    container.innerHTML = `
        <h2>${formDef.title}</h2>
        <p>${formDef.intro}</p>

        <form id="form-${formDef.id}">
            ${formDef.fields
            .map(field => renderField(field, formDef.id))
            .join("")}
        </form>
    `;

    container.scrollTop = 0; 
    initTextCounters(container);
    bindFormActions(formDef);

    const formEl = container.querySelector("form");
    loadPDFPreviews(formEl, formDef.id);
}

async function loadPDFPreviews(formEl, formId) {
    if (!formEl || !formId) return;

    const formData = window.PROJECT_STATE?.data?.formularios?.[formId] || {};

    const iframes = formEl.querySelectorAll("iframe.preview-pdf");

    for (const iframe of iframes) {
        const key = iframe.dataset.pdfKey;
        const index = Number(iframe.dataset.pdfIndex || 0);
        const value = formData[key];
        const base64 = Array.isArray(value) ? value[index] : value;

        if (!base64) continue;

        const dataUrl = base64.startsWith("data:")
            ? base64
            : `data:application/pdf;base64,${base64}`;

        const res = await fetch(dataUrl);
        const blob = await res.blob();
        iframe.src = URL.createObjectURL(blob);
    }
}