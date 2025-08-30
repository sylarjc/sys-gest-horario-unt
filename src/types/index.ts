// Para los tipos de datos principales de la aplicación en un solo lugar.

export type Course = {
    id: string;
    name: string;
    courseType: string;
    theoreticalHours: number;
    practicalHours: number;
    laboratoryHours: number;
    credits: number;
    department: string;
  };
  
  export type Cycle = {
    roman: string;
    year: string;
    period: string;
    academicYear: number;
    courses: Course[];
  };
  
  export type Docente = {
    id: number;
    nombre: string;
    imagen: string;
    tipo: "Principal" | "Asociado" | "Auxiliar";
    tipo_trabajo: "Tiempo completo" | "Tiempo parcial";
    link: string;
    cargo?: string;
  };