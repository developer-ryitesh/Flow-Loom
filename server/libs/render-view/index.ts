import path from "path";
import fs from "fs";
import express, { Express } from "express";

export function renderView(app: Express) {
   const frontend = path.resolve(process.cwd(), "build/views");
   const indexFile = path.join(frontend, "index.html");

   if (fs.existsSync(indexFile)) {
      app.use(express.static(frontend));

      app.get(/^\/(?!api).*/, (req, res) => {
         res.sendFile(indexFile);
      });
   } else {
      console.error("Frontend build not found:", indexFile);
   }
}
