/**
 * @file /js/bootstrap/initApp.js
 * 
 * @description Inicializa el núcleo de la aplicación y expone 
 * utilidades globales.
 */

import "../core/projectStore.js";

import {
    exportProjectToJson,
    importProjectFromJson
} from "../core/projectImportExport.js";

import {
    downloadPDF
} from "../pdf/pdfGenerator.js"

/**
 * Inicializa el core de la aplicación.
 */
export function initAppCore() {
    window.exportProjectToJson = exportProjectToJson;
    window.importProjectFromJson = importProjectFromJson;
    window.downloadPDF = downloadPDF;
    window.PROJECT_STATE.data["lastSaved"] = "Sin información"
    window.PROJECT_STATE.data.formularios = {};
}
