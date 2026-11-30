export const form3_8 = {
    id: "3_8",
    title: "3.8 Costos",
    intro: "Analiza la estructura de costos y la viabilidad económica del diseño.",
    fields: [
        {
            key: "costElements",
            label: "Elementos de costo",
            type: "text",
            max: 800*5,
            rows: 6,
            help: "Identifica materiales, componentes, procesos y mano de obra."
        },
        {
            key: "costAnalysis",
            label: "Análisis de la estructura de costos",
            type: "text",
            max: 800*5,
            rows: 6,
            help: "Analiza los rubros con mayor impacto económico."
        },
        {
            key: "economicViability",
            label: "Viabilidad económica",
            type: "text",
            max: 800*5,
            rows: 6,
            help: "Evalúa la viabilidad económica y estrategias de reducción de costos."
        },
        {
            key: "costTables",
            label: "Tablas y gráficos de costos",
            type: "pdf",
            help: "Sube hojas de costos, tablas de cálculo o gráficos en PDF."
        },
        {
            key: "pdfExtras",
            label: "Información de manufactura adicional",
            type: "pdf",
            help: "Sube en PDF archivos adicionales como diagramas de flujo, programas o diagramas de circuitos."
        }
    ]
};

