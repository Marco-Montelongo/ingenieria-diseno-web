import { form1_1 } from "../forms/form1_1.js";
import { form1_2 } from "../forms/form1_2.js";
import { form1_3 } from "../forms/form1_3.js";
import { form1_4 } from "../forms/form1_4.js";
import { form1_5 } from "../forms/form1_5.js";

import { form2_1 } from "../forms/form2_1.js";
import { form2_2 } from "../forms/form2_2.js";
import { form2_3 } from "../forms/form2_3.js";
import { form2_4 } from "../forms/form2_4.js";
import { form2_5 } from "../forms/form2_5.js";
import { form2_6 } from "../forms/form2_6.js";

import { form3_1 } from "../forms/form3_1.js";
import { form3_2 } from "../forms/form3_2.js";
import { form3_3 } from "../forms/form3_3.js";
import { form3_4 } from "../forms/form3_4.js";
import { form3_5 } from "../forms/form3_5.js";
import { form3_6 } from "../forms/form3_6.js";
import { form3_7 } from "../forms/form3_7.js";
import { form3_8 } from "../forms/form3_8.js";

import { generateGeneralCoverPdf } from "./generateGeneralCoverPdf.js";
import { BASE_PATH, loadImage } from "./pdfUtils.js";

const FORMS = {
    "1_1": form1_1,
    "1_2": form1_2,
    "1_3": form1_3,
    "1_4": form1_4,
    "1_5": form1_5,

    "2_1": form2_1,
    "2_2": form2_2,
    "2_3": form2_3,
    "2_4": form2_4,
    "2_5": form2_5,
    "2_6": form2_6,

    "3_1": form3_1,
    "3_2": form3_2,
    "3_3": form3_3,
    "3_4": form3_4,
    "3_5": form3_5,
    "3_6": form3_6,
    "3_7": form3_7,
    "3_8": form3_8
};

async function drawInstitutionalHeader(pdf) {
    const PAGE_WIDTH = pdf.internal.pageSize.getWidth();
    const MARGIN = 25.4;

    const escudoFI = await loadImage(`${BASE_PATH}/img/escudoFI.png`);
    const escudoUNAM = await loadImage(`${BASE_PATH}/img/escudoUNAM.png`);

    if (escudoFI) {
        pdf.addImage(escudoFI, "PNG", MARGIN, MARGIN, 20, 24);
    }

    if (escudoUNAM) {
        pdf.addImage(
            escudoUNAM,
            "PNG",
            PAGE_WIDTH - MARGIN - 20,
            MARGIN,
            20,
            24
        );
    }

    pdf.setFont("times", "bold");
    pdf.setFontSize(11);

    pdf.text(
        "UNIVERSIDAD NACIONAL AUTÓNOMA DE MÉXICO",
        PAGE_WIDTH / 2,
        MARGIN + 6,
        { align: "center" }
    );

    pdf.text(
        "FACULTAD DE INGENIERÍA",
        PAGE_WIDTH / 2,
        MARGIN + 12,
        { align: "center" }
    );

    pdf.text(
        "INGENIERÍA DE DISEÑO",
        PAGE_WIDTH / 2,
        MARGIN + 18,
        { align: "center" }
    );

    pdf.setFont("times", "normal");
}


export async function generatePDF(pdf, id) {
    const formData = window.PROJECT_STATE.data.formularios[id];
    if (!formData)
        return false;

    const formStructure = FORMS[id]
    
    pdf.addPage("letter", "portrait");

    /* =====================
       CONFIGURACIÓN GENERAL
    ====================== */
    const MARGIN = 25.4; // 1 pulgada
    const PAGE_WIDTH = pdf.internal.pageSize.getWidth();
    const PAGE_HEIGHT = pdf.internal.pageSize.getHeight();
    const LINE_HEIGHT = 6; // interlineado académico UNAM
    const BOTTOM_MARGIN = PAGE_HEIGHT - MARGIN;
    const maxWidth = PAGE_WIDTH - MARGIN * 2;

    let y = MARGIN + 28;

    pdf.setFont("times", "normal");
    pdf.setFontSize(12);

    /* =====================
       CONTROL DE PÁGINA
    ====================== */
    function checkPageBreak(extraHeight = 0) {
        if (y + extraHeight > BOTTOM_MARGIN) {
            pdf.addPage("letter", "portrait");
            y = MARGIN;
        }
    }

    /* =====================
       TEXTO FLUIDO
    ====================== */
    function writeFlowingText(lines) {
        for (let i = 0; i < lines.length; i++) {
            checkPageBreak(LINE_HEIGHT);
            const singleLine = (i == lines.length - 1) ? lines[i]: lines[i] + "\n";
            if (singleLine.length < 70)
                pdf.text(singleLine, MARGIN, y);
            else
                pdf.text(singleLine, MARGIN, y, {maxWidth: maxWidth, align: "justify"});
            y += LINE_HEIGHT;
        }
        y += LINE_HEIGHT; // espacio posterior
    }

    /* =====================
       TÍTULO + PÁRRAFO
       (protege solo el inicio)
    ====================== */
    function writeTitleWithParagraph(title, text, minLines = 3) {
        const lines = pdf.splitTextToSize(
            text,
            PAGE_WIDTH - MARGIN * 2
        );

        const minBlockHeight =
            LINE_HEIGHT + (minLines * LINE_HEIGHT);

        // Si el título + primeras líneas no caben, saltamos
        checkPageBreak(minBlockHeight);

        // Título
        pdf.setFont("times", "bold");
        pdf.text(title, MARGIN, y);
        pdf.setFont("times", "normal");
        y += LINE_HEIGHT;

        // Texto fluido
        writeFlowingText(lines);
    }

    function addCenteredImageWithLabel(imageData, label, index) {
        // --- Página horizontal para la imagen ---
        pdf.addPage("letter", "landscape");

        const PAGE_WIDTH_L = pdf.internal.pageSize.getWidth();
        const PAGE_HEIGHT_L = pdf.internal.pageSize.getHeight();
        const MARGIN_L = 25.4;

        const props = pdf.getImageProperties(imageData);
        const imgW = props.width;
        const imgH = props.height;

        const MAX_WIDTH = PAGE_WIDTH_L - MARGIN_L * 2;
        const MAX_HEIGHT = PAGE_HEIGHT_L - MARGIN_L * 2 - 25;

        const scale = Math.min(
            MAX_WIDTH / imgW,
            MAX_HEIGHT / imgH
        );

        const width = imgW * scale;
        const height = imgH * scale;

        const x = (PAGE_WIDTH_L - width) / 2;
        const yImg = (PAGE_HEIGHT_L - height) / 2 - 10;

        pdf.addImage(
            imageData,
            props.fileType || "PNG",
            x,
            yImg,
            width,
            height
        );

        // --- Pie de figura ---
        const captionY = yImg + height + 8;

        pdf.setFontSize(11);
        pdf.setFont(undefined, "bold");
        pdf.text(
            `Figura ${id.replace("_",".")}.${index}`,   // Aquí se pone "Figura 1.1" automáticamente
            PAGE_WIDTH_L / 2,
            captionY,
            { align: "center" }
        );

        pdf.setFont(undefined, "normal");
        const captionLines = pdf.splitTextToSize(
            label,                 // Solo el texto del campo
            PAGE_WIDTH_L - MARGIN_L * 2
        );

        pdf.text(
            captionLines,
            PAGE_WIDTH_L / 2,
            captionY + 6,
            { align: "center" }
        );

        pdf.setFontSize(12);
        y = BOTTOM_MARGIN;
    }

    await drawInstitutionalHeader(pdf);

    pdf.setFont("times", "bold");
    pdf.setFontSize(11);
    pdf.text("UNIVERSIDAD NACIONAL AUTÓNOMA DE MÉXICO", PAGE_WIDTH / 2, MARGIN + 6, { align: "center" });
    pdf.text("FACULTAD DE INGENIERÍA", PAGE_WIDTH / 2, MARGIN + 12, { align: "center" });
    pdf.text("INGENIERÍA DE DISEÑO", PAGE_WIDTH / 2, MARGIN + 18, { align: "center" });

    /* =====================
       TÍTULO DEL DOCUMENTO
    ====================== */
    y += LINE_HEIGHT;
    pdf.setFontSize(12);
    pdf.text(formStructure.title, PAGE_WIDTH / 2, y, { align: "center" });
    pdf.setFont("times", "normal");

    y += LINE_HEIGHT * 1.5;

    let imageFieldCounter = 0; // cuenta los campos de tipo imagen en el formulario

    formStructure.fields.forEach((field) => {
        const value = formData[field.key];
        if(!value) return;
        if (field.type === "image") {
            imageFieldCounter++; // nueva categoría de figura
            const images = Array.isArray(value) ? value : value ? [value] : [];

            images.forEach((imgBase64, idx) => {
                // Numeración: 1.1, 1.2, 2.1, etc.
                const figureNumber = `${idx + 1}`;

                addCenteredImageWithLabel(
                    imgBase64,
                    field.label,   // SOLO el label, sin "Figura X.Y"
                    figureNumber   // aquí sí le pasamos la numeración
                );
            });
        } else if (field.type === "pdf") {
            const pdfs = Array.isArray(value) ? value : value ? [value] : [];
            
            if (pdfs.length > 0) {
                pdf._pendingPDFs ??= [];
                
                pdfs.forEach((pdfBase64) => {
                    pdf._pendingPDFs.push({
                        afterPage: pdf.getNumberOfPages(),
                        base64: pdfBase64
                    });
                });

                y = BOTTOM_MARGIN + 1;
            }
        } else {
            writeTitleWithParagraph(
                `${field.label}`,
                value,
                3
            );
        }
    });
}

export async function insertPDFs(pdf, filename = "documento.pdf") {
    const pendingPDFs = pdf._pendingPDFs ?? [];

    if (pendingPDFs.length === 0) {
        pdf.save(filename);
        return;
    }

    const { PDFDocument } = window.PDFLib;

    const jspdfBytes = pdf.output("arraybuffer");
    const finalPDF = await PDFDocument.load(jspdfBytes);

    for (const pendingPDF of [...pendingPDFs].reverse()) {
        const extraPDF = await PDFDocument.load(pendingPDF.base64);
        const copiedPages = await finalPDF.copyPages(
            extraPDF,
            extraPDF.getPageIndices()
        );

        copiedPages.forEach((page, idx) => {
            finalPDF.insertPage(pendingPDF.afterPage + idx, page);
        });
    }

    const finalBytes = await finalPDF.save();
    const blob = new Blob([finalBytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

export async function downloadPDF() {
    const formsIds = ["1_1", "1_2", "1_3", "1_4", "1_5", "2_1", "2_2", "2_3", "2_4", "2_5", "2_6", "3_1", "3_2", "3_3", "3_4", "3_5", "3_6", "3_7", "3_8"];
    const {jsPDF} = window.jspdf;
    const pdf = new jsPDF("p", "mm", "letter");

    if(!await generateGeneralCoverPdf(pdf))
        return;
    for(const id of formsIds) {
        await generatePDF(pdf, id);
    }
    await insertPDFs(pdf, `Informe ${window.PROJECT_STATE.jsonName}.pdf`);
}