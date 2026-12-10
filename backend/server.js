import "dotenv/config";
import express from "express";
import cors from "cors";
import routes from "./routes/route.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use("/taches", routes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Le serveur demarre sur le port ${PORT}`);
});
