const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API для подсчета слов
app.post('/count', (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'No text provided' });

    const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    res.json({ words: wordCount });
});

// Отдаём фронтенд
app.get('/', (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<title>Счётчик слов</title>
<style>
body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f0f2f5; height: 100vh; margin: 0; display: flex; justify-content: center; align-items: center; }
.container { background: white; padding: 40px 30px; border-radius: 20px; box-shadow: 0 15px 30px rgba(0,0,0,0.15); width: 450px; text-align: center; }
h1 { margin-bottom: 25px; color: #333; }
textarea { width: 100%; height: 150px; padding: 15px; font-size: 16px; border-radius: 12px; border: 2px solid #ddd; outline: none; resize: vertical; transition: border-color 0.3s; }
textarea:focus { border-color: #4facfe; }
.counter { margin-top: 20px; display: flex; flex-direction: column; align-items: center; }
.counter-circle { width: 120px; height: 120px; border-radius: 50%; background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); display: flex; justify-content: center; align-items: center; color: white; font-size: 28px; font-weight: bold; box-shadow: 0 8px 20px rgba(0,0,0,0.2); margin-bottom: 10px; transition: transform 0.3s; }
.counter-circle.update { transform: scale(1.2); }
.progress-bar { width: 100%; height: 10px; background: #eee; border-radius: 5px; overflow: hidden; margin-top: 5px; }
.progress { height: 100%; background: #4facfe; width: 0%; transition: width 0.3s; }
button { margin-top: 20px; padding: 10px 20px; font-size: 16px; border-radius: 12px; border: none; cursor: pointer; background: #4facfe; color: #fff; transition: background 0.3s; }
button:hover { background: #00f2fe; }
</style>
</head>
<body>
<div class="container">
<h1>Счётчик слов</h1>
<textarea id="text-input" placeholder="Введите текст..."></textarea>
<div class="counter">
<div class="counter-circle" id="word-count">0</div>
<div class="progress-bar"><div class="progress" id="progress"></div></div>
</div>
<button id="reset-btn">Очистить текст</button>
<script>
const textarea = document.getElementById("text-input");
const wordCount = document.getElementById("word-count");
const progress = document.getElementById("progress");
const resetBtn = document.getElementById("reset-btn");

function countWords(text) { return text.trim() === "" ? 0 : text.trim().split(/\\s+/).length; }

function updateCounter() {
    const count = countWords(textarea.value);
    wordCount.classList.add("update");
    wordCount.textContent = count;
    setTimeout(() => wordCount.classList.remove("update"), 300);
    progress.style.width = Math.min(count, 100) + "%";
}

textarea.addEventListener("input", updateCounter);

resetBtn.addEventListener("click", () => { textarea.value = ""; updateCounter(); });

updateCounter();
</script>
</div>
</body>
</html>`);
});

// Запуск сервера
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
