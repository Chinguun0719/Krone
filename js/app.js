const categoryNames = {
  study: "STUDY / 学び",
  clubs: "CLUBS / 部活動",
  events: "EVENTS / イベント",
  free: "FREE TALK / フリートーク"
};

const initialPosts = [
  { id: "seed-1", category: "study", title: "集中できる勉強場所、みんなどこ使ってる？", body: "家だとついスマホを見ちゃう…。静かに勉強できるおすすめの場所や、集中するための工夫があったら教えてほしい！", author: "mizu", date: "2026.11.26", likes: 8 },
  { id: "seed-2", category: "clubs", title: "軽音メンバー募集！初心者も大歓迎です", body: "来年度に向けて新しいメンバーを探しています。楽器経験がなくてもOK。一緒に好きな曲を練習しませんか？", author: "放課後バンド", date: "2026.11.25", likes: 12 },
  { id: "seed-3", category: "events", title: "週末に行けるおすすめ展示・イベントある？", body: "友達と出かけたいけど、何か面白いイベントを探し中。東京で高校生でも行きやすい場所を知りたい！", author: "sora", date: "2026.11.24", likes: 5 },
  { id: "seed-4", category: "free", title: "最近ハマってる音楽を共有しよう", body: "通学中に聴く曲を増やしたいので、最近リピートしてる曲やアーティストを教えてください。ジャンルは何でも！", author: "nagi", date: "2026.11.23", likes: 17 },
  { id: "seed-5", category: "study", title: "英単語を覚えるのにおすすめの方法", body: "単語帳を何周してもすぐ忘れてしまいます。みんなが実践している覚え方やアプリがあれば知りたいです。", author: "K", date: "2026.11.22", likes: 9 },
  { id: "seed-6", category: "clubs", title: "文化祭で使える装飾アイデアを募集", body: "今年の企画で教室を飾りたい！低予算でできるアイデアや、作ってよかったものをぜひ教えてください。", author: "実行委員", date: "2026.11.21", likes: 4 }
];

const POST_STORAGE = "krone-posts-v1";
const LIKE_STORAGE = "krone-liked-v1";
let posts = readPosts();
let likedIds = new Set(JSON.parse(localStorage.getItem(LIKE_STORAGE) || "[]"));
let activeCategory = "all";

const grid = document.getElementById("postGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const shownCount = document.getElementById("shownCount");
const allCount = document.getElementById("allCount");
const dialog = document.getElementById("postDialog");
const form = document.getElementById("postForm");

function readPosts() {
  try {
    const stored = JSON.parse(localStorage.getItem(POST_STORAGE));
    return Array.isArray(stored) ? stored : [...initialPosts];
  } catch {
    return [...initialPosts];
  }
}

function persistPosts() {
  localStorage.setItem(POST_STORAGE, JSON.stringify(posts));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function renderPosts() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = posts.filter((post) => {
    const categoryMatch = activeCategory === "all" || post.category === activeCategory;
    const searchable = `${post.title} ${post.body} ${post.author} ${categoryNames[post.category]}`.toLowerCase();
    return categoryMatch && searchable.includes(query);
  });

  allCount.textContent = String(posts.length).padStart(2, "0");
  shownCount.textContent = `SHOWING ${String(filtered.length).padStart(2, "0")} NOTES`;
  emptyState.hidden = filtered.length > 0;
  grid.hidden = filtered.length === 0;

  grid.innerHTML = filtered.map((post, index) => {
    const liked = likedIds.has(post.id);
    return `
      <article class="post-card">
        <div class="post-card-top">
          <span class="post-category">${escapeHTML(categoryNames[post.category] || "COMMUNITY")}</span>
          <span class="post-number">NOTE ${String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3>${escapeHTML(post.title)}</h3>
        <p class="post-preview">${escapeHTML(post.body)}</p>
        <div class="post-meta">
          <span>${escapeHTML(post.author)} · ${escapeHTML(post.date)}</span>
          <button class="like-button ${liked ? "liked" : ""}" data-like="${escapeHTML(post.id)}" aria-label="いいね ${post.likes}件">
            ${liked ? "♥" : "♡"} ${post.likes}
          </button>
        </div>
      </article>`;
  }).join("");
}

function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll("[data-category]").forEach((button) => {
    button.classList.toggle("selected", button.classList.contains("filter-chip") && button.dataset.category === category);
    button.classList.toggle("active", button.classList.contains("nav-link") && button.dataset.category === category);
  });
  renderPosts();
}

document.querySelectorAll("[data-category]").forEach((button) => {
  button.addEventListener("click", () => setCategory(button.dataset.category));
});
searchInput.addEventListener("input", renderPosts);

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-like]");
  if (!button) return;
  const id = button.dataset.like;
  const post = posts.find((item) => item.id === id);
  if (!post) return;
  if (likedIds.has(id)) {
    likedIds.delete(id);
    post.likes = Math.max(0, post.likes - 1);
  } else {
    likedIds.add(id);
    post.likes += 1;
  }
  localStorage.setItem(LIKE_STORAGE, JSON.stringify([...likedIds]));
  persistPosts();
  renderPosts();
});

function openDialog() {
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}
function closeDialog() {
  dialog.close();
}
["openPost", "bottomCreate", "emptyCreate"].forEach((id) => {
  document.getElementById(id).addEventListener("click", openDialog);
});
document.getElementById("closeDialog").addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const title = String(data.get("title") || "").trim();
  const body = String(data.get("body") || "").trim();
  const author = String(data.get("author") || "").trim();
  const category = String(data.get("category") || "free");
  if (!title || !body || !author) return;

  posts.unshift({
    id: `post-${Date.now()}`,
    category,
    title,
    body,
    author,
    date: new Date().toLocaleDateString("ja-JP").replaceAll("/", "."),
    likes: 0
  });
  persistPosts();
  form.reset();
  closeDialog();
  setCategory("all");
  searchInput.value = "";
  renderPosts();
  document.getElementById("board").scrollIntoView({ behavior: "smooth" });
});

const mobileMenu = document.getElementById("mobileMenu");
mobileMenu.addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");
  nav.classList.toggle("open");
  mobileMenu.setAttribute("aria-expanded", String(nav.classList.contains("open")));
});

renderPosts();
