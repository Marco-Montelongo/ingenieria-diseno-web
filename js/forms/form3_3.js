export const form3_3 = {
    id: "3_3",
    title: "3.3 Selección de materiales",
    intro: "Analiza y selecciona los materiales más adecuados para cada componente del diseño.",
    fields: [
        {
            key: "componentFunctions",
            label: "Componentes y funciones",
            type: "text",
            max: 800*5,
            rows: 6,
            help: "Identifica los componentes estructurales principales y las funciones que desempeñan."
        },
        {
            key: "materialSelection",
            label: "Selección y justificación de materiales",
            type: "text",
            max: 800*6,
            rows: 6,
            help: "Justifica la selección final de materiales para cada componente."
        },
        {
            key: "materialsSelectionJustification",
            label: "Procedimiento de selección de materiales",
            type: "pdf",
            help: "Sube el procedimiento de seleccion de materiales en PDF."
        },
        {
            key: "materialEvaluation",
            label: "Evaluación de materiales",
            type: "text",
            max: 800*5,
            rows: 6,
            help: "Evalúa materiales considerando propiedades mecánicas, térmicas, estéticas y ambientales."
        },
        {
            key: "materialTable",
            label: "Tabla comparativa de materiales",
            type: "image",
            help: "Sube la tabla comparativa de propiedades y criterios de selección."
        }
    ]
};
