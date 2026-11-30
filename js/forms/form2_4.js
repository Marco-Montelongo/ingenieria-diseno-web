export const form2_4 = {
    id: "2_4",
    title: "2.4 Matriz morfológica",
    intro: "Organiza y combina alternativas de solución para cada subfunción del sistema mediante una matriz morfológica, con el fin de generar conceptos integrales de diseño.",
    fields: [
        {
            key: "identifiedSubfunctions",
            label: "Subfunciones del sistema",
            type: "text",
            max: 900*3,
            rows: 6,
            help: "Identifica y describe las subfunciones principales que componen el sistema técnico. Redacta un párrafo."
        },
        {
            key: "solutionAlternatives",
            label: "Alternativas por subfunción",
            type: "text",
            max: 900*3,
            rows: 6,
            help: "Enumera y describe las alternativas de solución disponibles para cada subfunción del sistema. Redacta un párrafo."
        },
        {
            key: "compatibilityAnalysis",
            label: "Compatibilidad entre alternativas",
            type: "text",
            max: 900*3,
            rows: 6,
            help: "Examina qué alternativas son compatibles entre sí y pueden integrarse funcionalmente dentro del sistema. Redacta un párrafo."
        },
        {
            key: "integratedConcepts",
            label: "Generación de conceptos integrales",
            type: "text",
            max: 900*3,
            rows: 6,
            help: "Explora y formula nuevos conceptos integrales que resulten de la combinación de diferentes alternativas de solución. Redacta un párrafo."
        },
        {
            key: "morphologicalMatrix",
            label: "Matriz morfológica y bocetos conceptuales",
            type: "image",
            help: "Sube la matriz morfológica junto con al menos tres bocetos o esquemas conceptuales que representen las configuraciones seleccionadas."
        },
        {
            key: "conceptEvaluation",
            label: "Evaluación de combinaciones",
            type: "text",
            max: 900*3,
            rows: 6,
            help: "Evalúa las combinaciones posibles considerando criterios como costo, materiales, complejidad, mantenimiento e impacto ambiental. Redacta un párrafo."
        },
        {
            key: "filteringMatrix",
            label: "Matriz de fitrado",
            type: "image",
            help: "Sube la matriz de filtrado."
        },
        {
            key: "bestCombinations",
            label: "Selección de combinaciones viables",
            type: "text",
            max: 900*3,
            rows: 6,
            help: "Determina qué combinaciones ofrecen un mejor desempeño técnico y mayor facilidad de uso. Redacta un párrafo."
        }
    ]
};
