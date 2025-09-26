import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

type Pastry = {
  id: number;
  name: string;
  price: number;
};

let pastries: Pastry[] = [
  { id: 1, name: "Kanelbulle", price: 25 },
  { id: 2, name: "Semla", price: 45 },
  { id: 3, name: "Prinsesstårta (slice)", price: 55 },
];

app.get("/pastries", (req, res) => {
  res.json(pastries);
});

app.post("/pastries", (req, res) => {
  const newPastry: Pastry = {
    id: pastries.length + 1,
    name: req.body.name,
    price: req.body.price,
  };
  pastries.push(newPastry);
  res.json({ message: "Pastry added successfully!", pastry: newPastry });
});

app.put("/pastries/:id", (req, res) => {
  const pastryId = parseInt(req.params.id);
  const pastry = pastries.find((p) => p.id === pastryId);
  if (!pastry) {
    return res.status(404).json({ message: "Pastry not found" });
  }

  pastry.name = req.body.name || pastry.name;
  pastry.price = req.body.price || pastry.price;
  res.json({ message: "Pastry updated successfully!", pastry });
});

app.delete("/pastries/:id", (req, res) => {
  const pastryId = parseInt(req.params.id);
  pastries = pastries.filter((p) => p.id !== pastryId);
  res.json({ message: "Pastry deleted successfully!" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
