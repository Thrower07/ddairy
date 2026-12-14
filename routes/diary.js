const express = require("express");
const mongoose = require("mongoose");
const Diary = require("../models/Diary");
const connectDB = require("../config/db");

const router = express.Router();

router.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("MongoDB 연결 오류:", error.message);
    res.status(503).json({ message: "데이터베이스에 연결할 수 없습니다. 환경변수를 확인해 주세요." });
  }
});

router.get("/", async (req, res) => {
  try {
    const diaries = await Diary.find().sort({ diaryDate: -1, createdAt: -1 });
    res.json(diaries);
  } catch (error) {
    res.status(500).json({ message: "일기 목록을 불러오지 못했습니다." });
  }
});

router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "올바르지 않은 일기 ID입니다." });
    }
    const diary = await Diary.findById(req.params.id);
    if (!diary) return res.status(404).json({ message: "일기를 찾을 수 없습니다." });
    res.json(diary);
  } catch (error) {
    res.status(500).json({ message: "일기를 불러오지 못했습니다." });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, content, diaryDate } = req.body;
    if (!title?.trim() || !content?.trim() || !diaryDate) {
      return res.status(400).json({ message: "제목, 날짜, 내용을 모두 입력해 주세요." });
    }
    const diary = await Diary.create({ title, content, diaryDate });
    res.status(201).json(diary);
  } catch (error) {
    res.status(400).json({ message: error.message || "일기를 저장하지 못했습니다." });
  }
});

router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "올바르지 않은 일기 ID입니다." });
    }
    const { title, content, diaryDate } = req.body;
    if (!title?.trim() || !content?.trim() || !diaryDate) {
      return res.status(400).json({ message: "제목, 날짜, 내용을 모두 입력해 주세요." });
    }
    const diary = await Diary.findByIdAndUpdate(
      req.params.id,
      { title, content, diaryDate },
      { new: true, runValidators: true }
    );
    if (!diary) return res.status(404).json({ message: "일기를 찾을 수 없습니다." });
    res.json(diary);
  } catch (error) {
    res.status(400).json({ message: error.message || "일기를 수정하지 못했습니다." });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "올바르지 않은 일기 ID입니다." });
    }
    const diary = await Diary.findByIdAndDelete(req.params.id);
    if (!diary) return res.status(404).json({ message: "일기를 찾을 수 없습니다." });
    res.json({ message: "일기가 삭제되었습니다." });
  } catch (error) {
    res.status(500).json({ message: "일기를 삭제하지 못했습니다." });
  }
});

module.exports = router;
