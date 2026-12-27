let currentType = "talent";

const talentTab = document.getElementById("talent-tab");
const eventTab = document.getElementById("event-tab");
const searchInput = document.getElementById("card-search");
const cardList = document.getElementById("card-list");

// タブ切り替え
talentTab.addEventListener("click", () => {
  currentType = "talent";
  updateTabs();
  loadCards();
});

eventTab.addEventListener("click", () => {
  currentType = "event";
  updateTabs();
  loadCards();
});

// タブの見た目を更新
function updateTabs() {
  talentTab.classList.toggle("active", currentType === "talent");
  eventTab.classList.toggle("active", currentType === "event");
}

// カードデータ読み込み
async function loadCards() {
  cardList.innerHTML = "<p>読み込み中...</p>";

  const file = currentType === "talent"
    ? "data/talent-cards.json"
    : "data/event-cards.json";

  try {
    const response = await fetch(file);

    if (!response.ok) {
      throw new Error("カードデータの読み込みに失敗しました");
    }

    const cards = await response.json();
    displayCards(cards);

  } catch (error) {
    cardList.innerHTML = "<p>カードデータを読み込めませんでした。</p>";
    console.error(error);
  }
}

// カード一覧表示
function displayCards(cards) {
  const keyword = searchInput.value.trim().toLowerCase();

  const filteredCards = cards.filter(card =>
    card.name.toLowerCase().includes(keyword)
  );

  if (filteredCards.length === 0) {
    cardList.innerHTML = "<p>該当するカードがありません。</p>";
    return;
  }

  cardList.innerHTML = filteredCards.map(card => `
    <div class="card-item">
      <h3>${card.name}</h3>
      <p>レアリティ：${card.rarity || "未設定"}</p>
      ${card.hp !== undefined ? `<p>HP：${card.hp}</p>` : ""}
      ${card.atk !== undefined ? `<p>ATK：${card.atk}</p>` : ""}
      ${card.effect ? `<p>${card.effect}</p>` : ""}
    </div>
  `).join("");
}

// 検索
searchInput.addEventListener("input", loadCards);

// 初期表示
loadCards();
