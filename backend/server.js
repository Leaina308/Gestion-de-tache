import "dotenv/config";
import express from "express";
import cors from "cors";
import routes from "./routes/route.js";
import authRoutes from "./routes/authRoute.js";
import profilRoutes from "./routes/profilRoute.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/taches", routes);
app.use("/profil", profilRoutes);
app.use("/uploads", express.static("uploads", { setHeaders: (res) => res.set("X-Content-Type-Option", "nosniff"), }));


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Le serveur demarre sur le port ${PORT}`);
});
