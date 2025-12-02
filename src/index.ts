import express from "express";
import courseRoutes from "./routes/course.routes";

const app = express();
app.use(express.json());

app.use("/courses", courseRoutes);

app.listen(3000, () => {
  console.log(" Servidor corriendo en http://localhost:3000");
});
