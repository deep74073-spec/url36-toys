(() => {
  "use strict";
  const products = Array.isArray(window.URL36_PRODUCTS) ? window.URL36_PRODUCTS : [];
  const affiliateTag = "shivazon09-21";
  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[ch]));
  const amazonUrl = p => "https://www.amazon.in/s?k=" +
    encodeURIComponent(p.search || p.name || "") + "&tag=" + affiliateTag;
  const detailUrl = p => "product.html?id=" + encodeURIComponent(p.id);
  const detail = document.getElementById("detail");

  if (detail) {
    const id = new URLSearchParams(location.search).get("id");
    const p = products.find(item => item.id === id);
    if (!p) {
      detail.innerHTML = '<h1>Product guide not found</h1><p>Please return to the category page and select a product.</p><a class="buy" href="index.html">Back to products</a>';
      return;
    }
    document.title = p.name + " | URL36";
    const features = (p.features || []).map(x => "<li>" + esc(x) + "</li>").join("");
    detail.innerHTML =
      '<p class="product-category">' + esc(p.category) + '</p>' +
      '<div class="product-art detail-art" aria-hidden="true">' + esc(p.icon || "🛍️") + '</div>' +
      '<h1>' + esc(p.name) + '</h1>' +
      '<p>' + esc(p.description) + '</p>' +
      '<h2>What to compare before buying</h2>' +
      '<ul class="feature-list">' + features + '</ul>' +
      '<p>Product availability, current price, seller and delivery details Amazon par check karein.</p>' +
      '<div class="detail-actions"><a class="buy" href="' + esc(amazonUrl(p)) + '" target="_blank" rel="sponsored nofollow noopener">Buy Now on Amazon India</a> ' +
      '<a class="text-link" href="index.html">Back to category</a></div>' +
      '<p class="affiliate-note">As an Amazon Associate I earn from qualifying purchases.</p>';
    return;
  }

  const grid = document.getElementById("products");
  const search = document.getElementById("search");
  const count = document.getElementById("count");
  const empty = document.getElementById("empty");
  if (!grid) return;

  function render(query = "") {
    const q = query.trim().toLowerCase();
    const matches = products.filter(p =>
      [p.name, p.category, p.description, p.search, ...(p.features || [])]
        .join(" ").toLowerCase().includes(q)
    );
    grid.innerHTML = matches.map(p =>
      '<article class="card">' +
      '<div class="product-art" aria-hidden="true">' + esc(p.icon || "🛍️") + '</div>' +
      '<p class="product-category">' + esc(p.category) + '</p>' +
      '<h2>' + esc(p.name) + '</h2>' +
      '<p>' + esc(p.description) + '</p>' +
      '<div class="card-actions"><a class="text-link" href="' + esc(detailUrl(p)) + '">View Details</a>' +
      '<a class="buy" href="' + esc(amazonUrl(p)) + '" target="_blank" rel="sponsored nofollow noopener">Buy on Amazon</a></div>' +
      '</article>'
    ).join("");
    if (count) count.textContent = matches.length + " product guides";
    if (empty) empty.hidden = matches.length > 0;
  }
  if (search) search.addEventListener("input", () => render(search.value));
  render();
})();
