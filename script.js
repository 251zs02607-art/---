
function fortune() {
  const results = ["大吉", "中吉", "小吉", "吉", "凶"];

  const random = Math.floor(Math.random() * results.length);

  document.getElementById("result").textContent =
    "今日の運勢は「" + results[random] + "」です！";
}
