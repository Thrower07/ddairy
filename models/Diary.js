const mongoose = require("mongoose");

const diarySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "제목을 입력해 주세요."],
      trim: true,
      maxlength: [100, "제목은 100자 이하로 입력해 주세요."]
    },
    content: {
      type: String,
      required: [true, "일기 내용을 입력해 주세요."],
      trim: true,
      maxlength: [10000, "내용은 10,000자 이하로 입력해 주세요."]
    },
    diaryDate: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.models.Diary || mongoose.model("Diary", diarySchema);
