const form = document.getElementById("entry-form");
const list = document.getElementById("list");
const filters = document.getElementById("filters");

let entries = JSON.parse(localStorage.getItem("entries")) || [];
let activeFilter = "all";

function saveAndRender() {
  localStorage.setItem("entries", JSON.stringify(entries));

  const visible =
    activeFilter === "all"
      ? entries
      : entries.filter((item) => item.bucket === activeFilter);

  list.innerHTML = visible
    .map(
      (item) =>
        `<li>
          <span><strong>[${item.bucket}]</strong> ${item.title}</span>
          <span>
            ${item.amount}
            <button data-delete="${item.id}">x</button>
          </span>
        </li>`
    )
    .join("");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value.trim();
  const amount = document.getElementById("amount").value;
  const bucket = document.getElementById("bucket").value;
  if (!title || !amount) return;

  entries.push({ id: Date.now(), title, amount, bucket });
  form.reset();
  saveAndRender();
});

filters.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-filter]");
  if (!btn) return;
  activeFilter = btn.dataset.filter;
  saveAndRender();
});

saveAndRender();

const fxRateEl = document.getElementById("fx-rate");

async function loadRate() {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    const bdt = data.rates?.BDT;
    if (!bdt) throw new Error("Missing BDT rate");

    fxRateEl.textContent = `Rate: 1 USD = ${bdt.toFixed(2)} BDT`;
  } catch (err) {
    fxRateEl.textContent = "Rate: offline (using manual entry)";
    console.error("FX fetch failed:", err);
  }
}

loadRate();