const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    name: "Meckson Christopher",
    portfolio: "Cloud Computing Portfolio",
    skills: ["Python", "React", "Machine Learning"],
    sections: ["About", "Skills", "Projects", "Contact"],
    status: "Backend API Running"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});