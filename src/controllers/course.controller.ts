//controlador
import { Request, Response } from "express";
import { courses } from "../data/courses";
import { Course, CourseLevel } from "../models/course.model";

// filtro 
function filterCourses(query: any) {
  return courses.filter((c) => {
    return (
      (!query.id || c.id === Number(query.id)) &&
      (!query.title || c.title.toLowerCase().includes(query.title.toLowerCase())) &&
      (!query.description ||
        c.description.toLowerCase().includes(query.description.toLowerCase())) &&
      (!query.durationHours || c.durationHours === Number(query.durationHours)) &&
      (!query.level || c.level === query.level)
    );
  });
}

export const getCourses = (req: Request, res: Response) => {
  const filtered = filterCourses(req.query);
  res.json(filtered);
};

export const getCourseById = (req: Request, res: Response) => {
  const course = courses.find((c) => c.id === Number(req.params.id));

  if (!course) return res.status(404).json({ message: "Curso no encontrado" });

  res.json(course);
};

export const createCourse = (req: Request, res: Response) => {
  const { title, description, durationHours, level } = req.body;

  if (!title || !description || !durationHours || !level)
    return res.status(400).json({ message: "Todos los campos son obligatorios" });

  const validLevels: CourseLevel[] = ["básico", "intermedio", "avanzado"];
  if (!validLevels.includes(level))
    return res.status(400).json({ message: "Nivel no valido" });

const lastCourse = courses.at(-1); 
const newId = lastCourse ? lastCourse.id + 1 : 1;

const newCourse: Course = {
  id: newId,
  title,
  description,
  durationHours,
  level,
};


  courses.push(newCourse);
  res.status(201).json(newCourse);
};

export const updateCourse = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const index = courses.findIndex((c) => c.id === id);
  if (index === -1) return res.status(404).json({ message: "Curso no encontrado" });

  const updated = { ...courses[index], ...req.body };

  courses[index] = updated;
  res.json(updated);
};

export const deleteCourse = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const index = courses.findIndex((c) => c.id === id);
  if (index === -1) return res.status(404).json({ message: "Curso no encontrado" });

  courses.splice(index, 1);
  res.json({ message: "Curso eliminado" });
};
