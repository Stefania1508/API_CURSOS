//modelo del curso
export type CourseLevel = "básico" | "intermedio" | "avanzado";

export interface Course {
  id: number;
  title: string;
  description: string;
  durationHours: number;
  level: CourseLevel;
}