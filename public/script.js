const diaryList = document.getElementById("diary-list");
const diaryCount = document.getElementById("diary-count");
const form = document.getElementById("diary-form");
const diaryIdInput = document.getElementById("diary-id");
const dateInput = document.getElementById("diary-date");
const titleInput = document.getElementById("diary-title");
const contentInput = document.getElementById("diary-content");
const formTitle = document.getElementById("form-title");
const submitButton = document.getElementById("submit-button");
const cancelButton = document.getElementById("cancel-button");
const formMessage = document.getElementById("form-message");

const today = new Date();
dateInput.value = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().slice(0, 10);

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function formatDate(dateString) {
  const [year, month, day] = dateString.split("-");
  return `${year}년 ${month}월 ${day}일`;
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "요청을 처리하지 못했습니다.");
  return data;
}

async function loadDiaries() {
  diaryList.innerHTML = '<div class="empty-state">일기를 불러오는 중입니다...</div>';
  try {
    const diaries = await request("/api/diaries");
    diaryCount.textContent = `${diaries.length}개의 기록`;
    if (!diaries.length) {
      diaryList.innerHTML = '<div class="empty-state">아직 작성한 일기가 없습니다.<br>오른쪽에서 첫 번째 일기를 작성해 보세요.</div>';
      return;
    }

    diaryList.innerHTML = diaries.map((diary) => `
      <article class="diary-card">
        <span class="diary-date">${escapeHTML(formatDate(diary.diaryDate))}</span>
        <h3>${escapeHTML(diary.title)}</h3>
        <p class="diary-preview">${escapeHTML(diary.content.length > 150 ? diary.content.slice(0, 150) + "…" : diary.content)}</p>
        <div class="card-actions">
          <button class="small-button" data-action="edit" data-id="${escapeHTML(diary._id)}">수정</button>
          <button class="small-button delete" data-action="delete" data-id="${escapeHTML(diary._id)}">삭제</button>
        </div>
      </article>
    `).join("");
  } catch (error) {
    diaryList.innerHTML = `<div class="empty-state">${escapeHTML(error.message)}<br>MongoDB 연결 설정을 확인해 주세요.</div>`;
  }
}

function resetForm() {
  form.reset();
  diaryIdInput.value = "";
  dateInput.value = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  formTitle.textContent = "오늘의 일기";
  submitButton.textContent = "일기 저장하기";
  cancelButton.classList.add("hidden");
  formMessage.textContent = "";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const id = diaryIdInput.value;
  const payload = {
    diaryDate: dateInput.value,
    title: titleInput.value.trim(),
    content: contentInput.value.trim()
  };

  try {
    await request(id ? `/api/diaries/${id}` : "/api/diaries", {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(payload)
    });
    formMessage.textContent = id ? "일기를 수정했습니다." : "일기를 저장했습니다.";
    resetForm();
    await loadDiaries();
  } catch (error) {
    formMessage.textContent = error.message;
  }
});

cancelButton.addEventListener("click", resetForm);

diaryList.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const { action, id } = button.dataset;
  if (action === "edit") {
    try {
      const diary = await request(`/api/diaries/${id}`);
      diaryIdInput.value = diary._id;
      dateInput.value = diary.diaryDate;
      titleInput.value = diary.title;
      contentInput.value = diary.content;
      formTitle.textContent = "일기 수정하기";
      submitButton.textContent = "수정 내용 저장";
      cancelButton.classList.remove("hidden");
      formMessage.textContent = "내용을 수정한 뒤 저장해 주세요.";
      window.scrollTo({ top: 0, behavior: "smooth" });
      titleInput.focus();
    } catch (error) {
      alert(error.message);
    }
  }

  if (action === "delete") {
    if (!confirm("이 일기를 삭제할까요? 삭제한 일기는 복구할 수 없습니다.")) return;
    try {
      await request(`/api/diaries/${id}`, { method: "DELETE" });
      if (diaryIdInput.value === id) resetForm();
      await loadDiaries();
    } catch (error) {
      alert(error.message);
    }
  }
});

loadDiaries();
