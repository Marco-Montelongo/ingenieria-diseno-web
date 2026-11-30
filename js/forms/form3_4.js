export const form3_4 = {
    id: "3_4",
    title: "3.4 Selección de componentes comerciales",
    intro: "Identifica y selecciona componentes comerciales estandarizados para el diseño.",
    fields: [
        {
            key: "commercialElements",
            label: "Componentes comerciales identificados",
            type: "text",
            max: 800*6,
            rows: 6,
            help: "Identifica los elementos del diseño que pueden resolverse con componentes comerciales."
        },
        {
            key: "componentEvaluation",
            label: "Evaluación de opciones comerciales",
            type: "text",
            max: 800*8,
            rows: 6,
            help: "Evalúa alternativas considerando desempeño, durabilidad, mantenimiento y disponibilidad."
        },
        {
            key: "commercialTable",
            label: "Tabla comparativa de componentes",
            type: "pdf",
            help: "Sube una tabla comparativa en PDF con las especificaciones, dimensiones y costos de los elementos más relevantes para el diseño."
        },
        {
            key: "finalComponentSelection",
            label: "Selección final y justificación",
            type: "text",
            max: 800*6,
            rows: 6,
            help: "Justifica los componentes seleccionados documentando referencias técnicas."
        }
    ]
};
