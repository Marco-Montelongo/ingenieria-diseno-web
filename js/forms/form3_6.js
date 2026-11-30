export const form3_6 = {
    id: "3_6",
    title: "3.6 Diseño para el ensamble",
    intro: "Analiza y optimiza el proceso de ensamble del producto.",
    fields: [
        {
            key: "assemblyJoints",
            label: "Uniones y fijaciones",
            type: "text",
            max: 800*8,
            rows: 6,
            help: "Identifica uniones, fijaciones y secuencia de montaje."
        },
        {
            key: "assemblyAnalysis",
            label: "Análisis del proceso de ensamble",
            type: "text",
            max: 800*6,
            rows: 6,
            help: "Analiza accesibilidad, interferencias y dificultades de montaje."
        },
        {
            key: "assemblyAlternatives",
            label: "Alternativas de ensamble",
            type: "text",
            max: 800*6,
            rows: 6,
            help: "Evalúa alternativas de ensamble mecánico o automatizado."
        },
        {
            key: "manufacturingDrawings",
            label: "Planos de manufactura",
            type: "pdf",
            help: "Sube en PDF los planos de manufactura."
        },
        {
            key: "assemblyDiagram",
            label: "Diagramas e instrucciones de ensamble",
            type: "pdf",
            help: "Sube en PDF los diagramas e instrucciones necesarios para el ensamble."
        }
    ]
};
