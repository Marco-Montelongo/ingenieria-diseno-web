import { BASE_PATH, loadImage } from "./pdfUtils.js";

export async function generateGeneralCoverPdf(pdf) {
    const projectData = window.PROJECT_STATE.data.formularios["Equipo"];
    if (!projectData) {
        alert("No se han agregado datos del proyecto.");
        return false;
    }

    /* =====================
       CONSTANTES
    ====================== */
    const PAGE_WIDTH = pdf.internal.pageSize.getWidth();
    const PAGE_HEIGHT = pdf.internal.pageSize.getHeight();
    const MARGIN = 25.4;
    const CENTER_X = PAGE_WIDTH / 2;

    /* =====================
       UTILIDADES
    ====================== */
    const centeredText = (text, y, size = 14, bold = false) => {
        pdf.setFont("times", bold ? "bold" : "normal");
        pdf.setFontSize(size);
        pdf.text(text, CENTER_X, y, {align: "center"});
    };

    /* =====================
       ESCUDOS (SIN APLASTAR)
    ====================== */
    const escudoFI = await loadImage(`${BASE_PATH}/img/escudoFI.png`);
    const escudoUNAM = await loadImage(`${BASE_PATH}/img/escudoUNAM.png`);
    const escudoW = 22;

    if (escudoFI) {
        const fi = pdf.getImageProperties(escudoFI);
        pdf.addImage(
            escudoFI,
            "PNG",
            MARGIN,
            15,
            escudoW,
            (fi.height * escudoW) / fi.width
        );
    }

    if (escudoUNAM) {
        const unam = pdf.getImageProperties(escudoUNAM);
        pdf.addImage(
            escudoUNAM,
            "PNG",
            PAGE_WIDTH - MARGIN - escudoW,
            15,
            escudoW,
            (unam.height * escudoW) / unam.width
        );
    }

    /* =====================
       ENCABEZADO INSTITUCIONAL
    ====================== */
    centeredText("UNIVERSIDAD NACIONAL AUTÓNOMA DE MÉXICO", 50, 16, true);
    centeredText("FACULTAD DE INGENIERÍA", 58, 16, true);
    centeredText("INGENIERÍA DE DISEÑO", 66, 14, true);

    /* =====================
       TÍTULO DEL PROYECTO
    ====================== */
    const titleY = 90;
    const titlePaddingBottom = 10;

    const projectTitle = (projectData.projectName || "").toUpperCase();
    const titleMaxWidth = PAGE_WIDTH - (MARGIN * 2);
    const titleLines = pdf.splitTextToSize(projectTitle, titleMaxWidth);

    centeredText(titleLines, titleY, 20, true);

    /* =====================
       INTEGRANTES DEL EQUIPO
    ===================== */
    const titleDimensions = pdf.getTextDimensions(titleLines);
    const titleHeight = titleDimensions.h;
    const gap = 20;

    let teamY = titleY + titleHeight + titlePaddingBottom;
    
    centeredText(`INTEGRANTES DEL EQUIPO ${projectData.teamNumber}`, teamY, 14, true);
    teamY += titlePaddingBottom;

    const members = (projectData.teamMembers || "")
        .split(/[;,\r\n]+/)
        .map(m => m.trim())
        .filter(Boolean)
        .slice(0, 7)
        .sort((a, b) => a.localeCompare(b, "es", { sensitivity: "base" }));

    const teamHeight = members.length*6;
    centeredText(members.join("\n"), teamY);
    teamY += teamHeight;

    /* =====================
       DATOS ACADÉMICOS
    ====================== */
    
    let academicY = teamY + titlePaddingBottom;
    centeredText(`Profesor(a): ${projectData.teacher || ""}`, academicY += titlePaddingBottom);
    centeredText(`Grupo: ${projectData.group || ""}`, academicY += titlePaddingBottom);
    centeredText(`Semestre: ${projectData.semester || ""}`, academicY += titlePaddingBottom);

    /* =====================
       FECHA (SIEMPRE AL FINAL)
    ====================== */
    const formattedDate = new Date().toLocaleDateString("es-MX", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    centeredText(`Ciudad Universitaria, ${formattedDate}`, PAGE_HEIGHT - MARGIN, 12, false);
    return true;
}
