/* =====================================================================
   render.js — builds the pages from the content in projects.js.
   ---------------------------------------------------------------------
   You normally never need to edit this file. It:
     1. Reads SITE and PROJECTS from projects.js.
     2. Looks at <body data-page="..."> to know which page it is on.
     3. Builds the home page or one project page.

   Safety note: all text is inserted with textContent (never innerHTML),
   so nothing you type in projects.js can break the page or run code.
   ===================================================================== */

(function () {
  "use strict";

  /* ---------- Small helpers ---------- */

  // Create an element: el("p", { className: "x" }, child1, child2, ...)
  function el(tag, props, ...children) {
    const node = document.createElement(tag);
    Object.assign(node, props || {});
    for (const child of children) {
      if (child == null || child === false) continue;
      node.append(child);
    }
    return node;
  }

  // Turn a string into text, wrapping any [WRITE: ...] placeholder in a
  // yellow <mark> so unfinished text is obvious on the page.
  function text(str) {
    const frag = document.createDocumentFragment();
    const parts = String(str).split(/(\[WRITE:[^\]]*\])/);
    for (const part of parts) {
      if (!part) continue;
      if (part.startsWith("[WRITE:")) {
        frag.append(el("mark", { className: "placeholder", textContent: part }));
      } else {
        frag.append(document.createTextNode(part));
      }
    }
    return frag;
  }

  // True if a field has something to show.
  function has(value) {
    if (Array.isArray(value)) return value.some((v) => String(v).trim() !== "");
    return value != null && String(value).trim() !== "";
  }

  // List of strings -> list of <p> paragraphs.
  function paragraphs(list) {
    return (Array.isArray(list) ? list : [list]).filter(has).map((p) => el("p", {}, text(p)));
  }

  // A titled section on a project page; skipped if it has no content.
  // The first item may be a section note; a section with only a note is skipped.
  function section(id, heading, ...content) {
    const items = content.flat().filter(Boolean);
    if (items.filter((n) => !n.classList || !n.classList.contains("section-note")).length === 0) return null;
    return el("section", { className: "block", id },
      el("h2", {}, heading),
      ...items
    );
  }

  // "Team project · July 2025 – ongoing · Awaiting competition"
  function metaLine(project) {
    return [project.teamType, project.dates, project.status].filter(has).join(" · ");
  }

  // Optional small note under a section heading (from sectionNotes).
  function sectionNote(project, key) {
    const notes = project.sectionNotes || {};
    return has(notes[key]) ? el("p", { className: "section-note" }, text(notes[key])) : null;
  }


  /* ---------- Photos ---------- */

  // One photo inside a <figure>, with optional caption and credit.
  // Clicking the photo opens the full-size image in a new tab.
  function figure(photo, options) {
    const img = el("img", {
      src: photo.src,
      alt: photo.alt || "",
      loading: options.eager ? "eager" : "lazy",
      decoding: "async"
    });
    const link = el("a", {
      href: photo.src,
      target: "_blank",
      rel: "noopener",
      className: "photo-link"
    }, img);
    link.setAttribute("aria-label", "Open full-size photo in a new tab");

    let caption = null;
    if (has(photo.caption) || has(photo.credit)) {
      caption = el("figcaption", {},
        has(photo.caption) ? text(photo.caption) : null,
        has(photo.credit) ? el("span", { className: "credit", textContent: "Photo: " + photo.credit }) : null
      );
    }
    return el("figure", { className: options.className || "" }, link, caption);
  }


  /* ---------- YouTube videos ----------
     To keep the page fast and private, no YouTube player loads at first.
     Each video shows only a thumbnail image with a play button. When the
     reader clicks it, it is replaced by the real player from
     youtube-nocookie.com (YouTube's privacy-enhanced mode).
     Before the click, the only request to Google is the thumbnail image
     from i.ytimg.com, which sets no cookies.                            */
  function video(v, index, projectTitle) {
    const label = has(v.title) ? v.title : projectTitle + " video " + (index + 1);
    const accessibleName = label.startsWith("[WRITE:") ? projectTitle + " video " + (index + 1) : label;

    const frame = el("div", { className: "video-frame" + (v.vertical ? " vertical" : "") });
    const button = el("button", { type: "button", className: "video-play" },
      el("img", {
        src: "https://i.ytimg.com/vi/" + encodeURIComponent(v.youtubeId) + "/hqdefault.jpg",
        alt: "",
        loading: "lazy",
        decoding: "async"
      }),
      el("span", { className: "play-icon" })
    );
    button.setAttribute("aria-label", "Play video: " + accessibleName);
    // If the thumbnail can't load, hide it so no broken-image icon shows.
    button.querySelector("img").addEventListener("error", function () { this.style.display = "none"; });

    button.addEventListener("click", function () {
      const iframe = el("iframe", {
        src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.youtubeId) + "?autoplay=1&rel=0",
        title: accessibleName,
        allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
        allowFullscreen: true,
        referrerPolicy: "strict-origin-when-cross-origin"
      });
      frame.replaceChildren(iframe);
      iframe.focus();
    });
    frame.append(button);

    return el("figure", { className: "video" + (v.vertical ? " is-vertical" : "") },
      frame,
      el("figcaption", {},
        text(label),
        " ",
        el("a", {
          href: "https://www.youtube.com/watch?v=" + encodeURIComponent(v.youtubeId),
          target: "_blank",
          rel: "noopener",
          className: "yt-link",
          textContent: "Open on YouTube"
        })
      )
    );
  }


  /* ---------- Home page ---------- */
  function renderHome() {
    document.title = SITE.name + " — Engineering Portfolio";

    // Intro
    const intro = document.getElementById("intro");
    intro.append(...paragraphs(SITE.intro));

    // Project cards
    const list = document.getElementById("project-list");
    for (const project of PROJECTS) {
      const cover = project.photos && project.photos[0];
      const card = el("li", { className: "card" },
        el("a", { href: "project.html?id=" + encodeURIComponent(project.id), className: "card-link" },
          cover ? el("img", { src: cover.src, alt: cover.alt || "", loading: "lazy", decoding: "async" }) : null,
          el("div", { className: "card-body" },
            el("h3", {}, project.title),
            el("p", { className: "meta", textContent: metaLine(project) }),
            has(project.summary) ? el("p", { className: "summary" }, text(project.summary)) : null,
            el("span", { className: "more", textContent: "View project →" })
          )
        )
      );
      list.append(card);
    }

    // Skills
    const skills = document.getElementById("skill-groups");
    for (const group of SITE.skills) {
      skills.append(el("div", { className: "skill-group" },
        el("h3", {}, group.group),
        el("ul", { className: "tags" }, ...group.items.map((item) => el("li", {}, text(item))))
      ));
    }
  }


  /* ---------- Project page ---------- */
  function renderProject() {
    const main = document.getElementById("project");
    const id = new URLSearchParams(window.location.search).get("id");
    const index = PROJECTS.findIndex((p) => p.id === id);

    // Unknown or missing id: show a friendly message.
    if (index === -1) {
      document.title = "Project not found — " + SITE.name;
      main.append(
        el("h1", {}, "Project not found"),
        el("p", {}, el("a", { href: "index.html", textContent: "Back to all projects" }))
      );
      return;
    }

    const p = PROJECTS[index];
    document.title = p.title + " — " + SITE.name;

    // Section heading, unless this project renames it (headings field).
    const H = (key, fallback) => (p.headings && has(p.headings[key])) ? p.headings[key] : fallback;

    // Extra sections: by default after "The problem"; after: "built"
    // puts one right after "What I designed and built".
    const extras = (p.extraSections || []).map((x, i) => ({ x, i }));
    const extraSection = ({ x, i }) =>
      section("extra-" + (i + 1), x.heading, sectionNote(p, x.heading), paragraphs(x.text));

    const photos = p.photos || [];
    const hero = photos[0];
    const gallery = photos.slice(1);

    // .filter(Boolean) drops sections that were skipped (empty fields)
    main.append(...[
      // Title and key facts
      el("header", { className: "project-head" },
        el("h1", {}, p.title),
        el("p", { className: "meta", textContent: metaLine(p) })
      ),

      // Large lead photo
      hero ? figure(hero, { eager: true, className: "hero" }) : null,

      // Optional overview paragraph(s) right under the lead photo
      has(p.overview) ? el("div", { className: "overview" }, ...paragraphs(p.overview)) : null,

      section("role", H("role", "My role"), sectionNote(p, "role"), paragraphs(p.role)),
      section("problem", H("problem", "The problem"), sectionNote(p, "problem"), paragraphs(p.problem)),

      // Extra sections placed after "The problem" (e.g. "Inspired by nature")
      ...extras.filter((e) => e.x.after !== "built").map(extraSection),

      section("built", H("built", "What I designed and built"), sectionNote(p, "built"), paragraphs(p.built)),

      // Extra sections placed after "What I designed and built" (e.g. "Testing")
      ...extras.filter((e) => e.x.after === "built").map(extraSection),

      has(p.results)
        ? section("results", H("results", "Results"), sectionNote(p, "results"),
            el("ul", { className: "results" }, ...p.results.filter(has).map((r) => el("li", {}, text(r)))))
        : null,

      has(p.tools)
        ? section("tools", H("tools", "Tools and languages"),
            el("ul", { className: "tags" }, ...p.tools.map((t) => el("li", {}, text(t)))),
            has(p.toolsNote) ? el("p", { className: "note" }, text(p.toolsNote)) : null)
        : null,

      has(p.videos)
        ? section("videos", "Videos",
            el("div", { className: "video-grid" }, ...p.videos.map((v, i) => video(v, i, p.title))))
        : null,

      gallery.length
        ? section("photos", "Photos",
            el("div", { className: "gallery" }, ...gallery.map((ph) => figure(ph, { className: "thumb" }))))
        : null,

      // Previous / next project links
      PROJECTS.length > 1 ? pager(index) : null
    ].filter(Boolean));
  }

  function pager(index) {
    const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    const nav = el("nav", { className: "pager" },
      el("a", { href: "project.html?id=" + encodeURIComponent(prev.id), textContent: "← " + prev.title }),
      el("a", { href: "project.html?id=" + encodeURIComponent(next.id), textContent: next.title + " →" })
    );
    nav.setAttribute("aria-label", "More projects");
    return nav;
  }


  /* ---------- Shared header name and footer year ---------- */
  function renderShared() {
    for (const node of document.querySelectorAll("[data-site-name]")) node.textContent = SITE.name;
    const sub = document.querySelector("[data-site-sub]");
    if (sub) {
      sub.textContent = [SITE.grade, SITE.school].filter(has).join(" · ");
      // Optional email link (SITE.email in projects.js)
      if (has(SITE.email)) {
        sub.append(" · ", el("a", { href: "mailto:" + SITE.email, textContent: SITE.email }));
      }
    }
    const year = document.querySelector("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());
  }


  /* ---------- Start ---------- */
  renderShared();
  const page = document.body.dataset.page;
  if (page === "home") renderHome();
  if (page === "project") renderProject();
})();
