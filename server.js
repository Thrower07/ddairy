require("dotenv").config();

const express = require("express");
const path = require("path");
const connectDB = require("./config/db");
const diaryRoutes = require("./routes/diary");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Diary API is running" });
});

app.use("/api/diaries", diaryRoutes);

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

if (require.main === module) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`서버 실행 중: http://localhost:${PORT}`);
      });
    })
    .catch((error) => {
      console.error("서버를 시작하지 못했습니다:", error.message);
      process.exit(1);
    });
}

module.exports = app;
