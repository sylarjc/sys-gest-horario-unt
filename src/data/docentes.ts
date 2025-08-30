export type Docente = {
  id: number;
  nombre: string;
  imagen: string;
  tipo: "Principal" | "Asociado" | "Auxiliar";
  tipo_trabajo: "Tiempo completo" | "Tiempo parcial";
  link: string;
  cargo?: string; // No todos los docentes lo tienen definido, por eso es opcional
};

export const docentes: Docente[] = [
  {
    id: 4891,
    nombre: "José Antonio Rodriguez Melquiades",
    imagen: "/JARM.jpg",
    tipo: "Principal",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/4891",
  },
  {
    id: 4893,
    nombre: "Jorge Luis Gutierrez Gutierrez",
    imagen: "/Gutierrez.png",
    tipo: "Principal",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/4893",
    cargo: "Director de departamento académico",
  },
  {
    id: 4798,
    nombre: "Carlos Enrique Castillo Diestra",
    imagen: "/CastilloDiestra.jpeg",
    tipo: "Asociado",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/4798",
  },
  {
    id: 4779,
    nombre: "Jose Gabriel Cruz Silva",
    imagen: "/Cruz_Silva.jpg",
    tipo: "Asociado",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/4779",
    cargo: "Director de escuela",
  },
  {
    id: 5572,
    nombre: "Edwin Raúl Mendoza Torres",
    imagen: "/Edwin_Mendoza.jpeg",
    tipo: "Asociado",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/5572",
  },
  {
    id: 5263,
    nombre: "Iris Áurea Cruz Florián",
    imagen: "/IRIS_INFO.jpg",
    tipo: "Auxiliar",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/5263",
  },
  {
    id: 5443,
    nombre: "Yenny Milagritos Sifuentes Díaz",
    imagen: "/Yenny_Sifuentes.jpg",
    tipo: "Principal",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/5443",
    cargo: "Jefe de calidad",
  },
  {
    id: 5703,
    nombre: "José Luis Peralta Luján",
    imagen: "/JPeralta.jpg",
    tipo: "Asociado",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/5703",
  },
  {
    id: 5408,
    nombre: "Ricardo Manuel Guevara Ruiz",
    imagen: "/ricardoguevara.jpg",
    tipo: "Asociado",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/5408",
  },
  {
    id: 5920,
    nombre: "Anthony Jose Gomez Morales",
    imagen: "/AGomez.jpg",
    tipo: "Asociado",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/5920",
    cargo: "Director de currícula (COTECCU)",
  },
  {
    id: 6173,
    nombre: "Liz Sofia Pedro Huaman",
    imagen: "/Sofia_Pedro.png",
    tipo: "Auxiliar",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/6173",
  },
  {
    id: 5799,
    nombre: "Juan Orlando Salazar Campos",
    imagen: "/JOrlando.png",
    tipo: "Asociado",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/5799",
  },
  {
    id: 51030,
    nombre: "Juan Francisco Pacheco Torres",
    imagen: "/Pacheco.jpg",
    tipo: "Auxiliar",
    tipo_trabajo: "Tiempo parcial",
    link: "/docente/51030",
  },
  {
    id: 50531,
    nombre: "Victor Jaime Polo Romero",
    imagen: "/avatar_hombre.jpg",
    tipo: "Auxiliar",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/50531",
  },
  {
    id: 51098,
    nombre: "Celestino Medardo Quispe Varon",
    imagen: "/Medardo.jpeg",
    tipo: "Auxiliar",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/51098",
  },
  {
    id: 5264,
    nombre: "Christian Araujo Gonzalez",
    imagen: "/avatar_hombre.jpg",
    tipo: "Auxiliar",
    tipo_trabajo: "Tiempo completo",
    link: "/docente/5264",
  },
];
