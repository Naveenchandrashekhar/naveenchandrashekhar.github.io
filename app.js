
(() => {
  "use strict";

  const data = window.PORTFOLIO || { profile: {}, entries: [] };
  const entriesRoot = document.getElementById("entries");
  const filtersRoot = document.getElementById("filters");
  const emptyState = document.getElementById("empty-state");
  const yearNode = document.getElementById("year");
  const contactRoot = document.getElementById("contact-links");

  if (yearNode) yearNode.textContent = new Date().getFullYear();

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function renderDetails(details, links) {
    if ((!details || !details.length) && (!links || !links.length)) return "";

    return `
      <details class="entry-details">
        <summary>More about this entry</summary>
        <div class="entry-details-content">
          ${(details || []).map(paragraph =>
            `<p>${escapeHTML(paragraph)}</p>`
          ).join("")}

          ${links && links.length ? `
            <div class="entry-document-links">
              <p><strong>Project documents</strong></p>
              <ul>
                ${links.map(link => `
                  <li>
                    <a href="${escapeHTML(link.url)}"
                       target="_blank"
                       rel="noopener noreferrer">
                      ${escapeHTML(link.label)} ↗
                    </a>
                  </li>
                `).join("")}
              </ul>
            </div>
          ` : ""}
        </div>
      </details>`;
  }

  function renderCard(entry) {
    const tags = (entry.tags || [])
      .map(tag => `<span class="tag">${escapeHTML(tag)}</span>`)
      .join("");

    return `
      <article class="entry-card">
        <div class="entry-topline">
          <span class="entry-category">${escapeHTML(entry.category)}</span>
          ${entry.status ? `<span class="entry-status">${escapeHTML(entry.status)}</span>` : ""}
        </div>
        <h3>${escapeHTML(entry.title)}</h3>
        ${entry.meta ? `<p class="entry-meta">${escapeHTML(entry.meta)}</p>` : ""}
        ${Array.isArray(entry.description)
          ? entry.description.map(paragraph =>
              `<p class="entry-description">${escapeHTML(paragraph)}</p>`
            ).join("")
          : `<p class="entry-description">${escapeHTML(entry.description)}</p>`}
        ${tags ? `<div class="tag-list" aria-label="Topics">${tags}</div>` : ""}
        ${renderDetails(entry.details, entry.links)}
      </article>`;
  }

  function showFilter(category) {
    const visible = category === "All"
      ? data.entries
      : data.entries.filter(entry => entry.category === category);

    entriesRoot.innerHTML = visible.map(renderCard).join("");
    emptyState.hidden = visible.length > 0;
  }

  filtersRoot?.addEventListener("click", event => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;

    filtersRoot.querySelectorAll(".filter-chip").forEach(chip => {
      const active = chip === button;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    showFilter(button.dataset.filter);
  });

  function addContactLink(label, href, external = true) {
    if (!href) return;
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    if (external) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = " ↗";
    link.appendChild(arrow);
    contactRoot.appendChild(link);
  }

  if (data.profile?.linkedinUrl) addContactLink("LinkedIn", data.profile.linkedinUrl);
  if (data.profile?.email) addContactLink("Email", `mailto:${data.profile.email}`, false);

  showFilter("All");
})();
