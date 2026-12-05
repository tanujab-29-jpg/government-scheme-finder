const grid = document.getElementById("schemeGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const count = document.getElementById("schemeCount");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function schemeCard(s) {
  return `<article class="scheme-card">
    <span class="tag">${escapeHTML(s.category)}</span>
    <h3>${escapeHTML(s.name)}</h3>
    <p>${escapeHTML(s.description)}</p>
    <div class="benefit"><b>Benefit:</b> ${escapeHTML(s.benefit)}</div>
    <div class="card-bottom"><small>${escapeHTML(s.who)}</small><a href="${escapeHTML(s.official_url)}" target="_blank" rel="noopener noreferrer">Official portal ↗</a></div>
  </article>`;
}
async function loadSchemes() {
  const params = new URLSearchParams({q: searchInput.value, category: categoryFilter.value});
  try {
    const response = await fetch(`/api/schemes?${params}`);
    if (!response.ok) throw new Error("Could not load schemes");
    const schemes = await response.json();
    count.textContent = `${schemes.length} schemes listed`;
    grid.innerHTML = schemes.length ? schemes.map(schemeCard).join("") : '<p class="empty">No schemes found. Try another search or category.</p>';
  } catch (error) {
    grid.innerHTML = '<p class="empty">Unable to load schemes. Please refresh the page.</p>';
    count.textContent = "Connection error";
  }
}
searchInput.addEventListener("input", loadSchemes);
categoryFilter.addEventListener("change", loadSchemes);
document.getElementById("eligibilityForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form).entries());
  const result = document.getElementById("recommendationResult");
  result.classList.remove("hidden");
  result.innerHTML = "<p>Checking your details…</p>";
  try {
    const response = await fetch("/api/recommend", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Unable to check eligibility");
    result.innerHTML = `<h3>${data.count} possible match${data.count===1?"":"es"} found</h3>
      <p>${escapeHTML(data.note)}</p>
      <div class="scheme-grid">${data.schemes.length ? data.schemes.map(schemeCard).join("") : '<p class="empty">No matches in this demo dataset. Try browsing the full directory or check official portals for state-specific schemes.</p>'}</div>`;
  } catch (error) {
    result.innerHTML = `<p>${escapeHTML(error.message)}</p>`;
  }
});
loadSchemes();
