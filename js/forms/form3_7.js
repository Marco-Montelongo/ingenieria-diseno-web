export const form3_7 = {
    id: "3_7",
    title: "3.7 CAD / CAM y FEM",
    intro: "Modela, simula y optimiza el diseño mediante herramientas digitales.",
    fields: [
        {
            key: "femResults",
            label: "Análisis de resultados FEM",
            type: "text",
            max: 800*5,
            rows: 6,
            help: "Analiza deformaciones, esfuerzos y factores de seguridad."
        },
        {
            key: "cadFemImages",
            label: "Modelo CAD y simulación FEM",
            type: "image",
            help: "Sube imágenes del modelo CAD y de los resultados de la simulación FEM."
        },
        {
            key: "designOptimization",
            label: "Optimización del diseño",
            type: "text",
            max: 800*3,
            rows: 6,
            help: "Describe las mejoras realizadas al diseño a partir de los resultados obtenidos."
        }
    ]
};
