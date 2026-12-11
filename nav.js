(function () {
  var W = 1920;
  var img = document.querySelector("img.page");
  var stage = document.querySelector(".stage");
  var H = Number(img.getAttribute("data-h"));
  var headerKey = document.body.getAttribute("data-header");
  var page = document.body.getAttribute("data-page");
  var section = document.body.getAttribute("data-section");

  var header = {
    a: { y: 70, h: 126 },
    b: { y: 58, h: 126 }
  }[headerKey];

  var book = {
    a: { x: 1528, y: 93, w: 290, h: 70 },
    b: { x: 1532, y: 84, w: 294, h: 70 }
  }[headerKey];

  var sections = {
    concerns: { href: "concerns.html", x: 308, w: 112 },
    treatments: { href: "treatments.html", x: 308, w: 128 },
    regenerative: { href: "regenerative.html", x: 308, w: 196 },
    concierge: { href: "concierge.html", x: 308, w: 118 },
    about: { href: "about.html", x: 308, w: 78 },
    resources: { href: "resources-blogs.html", x: 308, w: 118 }
  };

  var menus = {
    concerns: [
      ["Spine & Back Pain", "concerns-spine.html"],
      ["Joint & Musculoskeletal Pain", "concerns-joint.html"],
      ["Complex Nerve Pain & Neuropathy", "concerns-nerve.html"],
      ["Chronic Migraines & Headaches", "concerns-migraines.html"]
    ],
    treatments: [
      ["Migraine & Headache Treatments", "treatments-migraine-shield.html"],
      ["Discseel® Procedure", "treatments-discseel.html"],
      ["Minimally Invasive Spine Procedures", "treatments-spine.html", [
        ["BVNA (Basivertebral Nerve Ablation)", "treatments-spine.html"],
        ["MILD (Minimally Invasive Lumbar Decompression)", "treatments-spine.html"],
        ["Minuteman", "treatments-spine.html"],
        ["Kyphoplasty", "treatments-spine.html"],
        ["Sacroiliac (SI) Joint Fusion", "treatments-spine.html"]
      ]],
      ["Targeted Pain Injections & Nerve Therapies", "treatments-nerve-blocks.html", [
        ["Epidural", "treatments-nerve-blocks.html"],
        ["Joint Injections", "treatments-nerve-blocks.html"],
        ["RFA (Radiofrequency Ablation)", "treatments-nerve-blocks.html"],
        ["SCS (Spinal Cord Stimulator)", "treatments-nerve-blocks.html"],
        ["PNS (Peripheral Nerve Stimulator)", "treatments-nerve-blocks.html"],
        ["DRG (Dorsal Root Ganglion)", "treatments-nerve-blocks.html"]
      ]]
    ],
    regenerative: [
      ["PRP (Platelet-Rich Plasma)", "regenerative-prp.html"],
      ["BMAC (Bone Marrow Concentrate)", "regenerative.html"],
      ["MFAT (Adipose Tissue Therapy)", "regenerative.html"],
      ["Dezawa Muse Cells", "regenerative.html"],
      ["Exosomes", "regenerative.html"]
    ],
    resources: [
      ["Articles & Videos", "resources-blogs.html"],
      ["Patient Stories", "resources-testimonials.html"]
    ]
  };

  var nav = [
    { key: "logo", label: "Home", x: 100, w: 400, href: "index.html" },
    { key: "concerns", label: "Concerns", x: 520, w: 160, href: "concerns.html" },
    { key: "treatments", label: "Treatments", x: 680, w: 165, href: "treatments.html" },
    { key: "regenerative", label: "Regenerative Care", x: 845, w: 230, href: "regenerative.html" },
    { key: "concierge", label: "Concierge", x: 1075, w: 150, href: "concierge.html" },
    { key: "about", label: "About", x: 1225, w: 110, href: "about.html" },
    { key: "resources", label: "Resources", x: 1335, w: 160, href: "resources-blogs.html" }
  ];

  var pills = {
    concerns: [
      [690, 1040, 900, 420, "concerns-spine.html", "Spine & Back Pain"],
      [690, 1470, 900, 410, "concerns-joint.html", "Joint & Musculoskeletal Pain"],
      [690, 1888, 900, 400, "concerns-nerve.html", "Complex Nerve Pain & Neuropathy"],
      [690, 2290, 900, 430, "concerns-migraines.html", "Chronic Migraines & Headaches"]
    ],
    treatments: [
      [700, 1045, 880, 410, "treatments-migraine-shield.html", "Migraine & Headache Treatment"],
      [700, 1455, 880, 385, "treatments-discseel.html", "Discseel Procedure"],
      [700, 1840, 880, 395, "treatments-spine.html", "Minimally Invasive Spine Procedures"],
      [700, 2235, 880, 420, "treatments-nerve-blocks.html", "Nerve Blocks & Neuromodulation"]
    ],
    regenerative: [
      [700, 1065, 900, 520, "regenerative-pioneer.html", "Pioneer Authority"],
      [700, 1595, 900, 485, "regenerative-tissue.html", "Targeted Cellular & Tissue Repair"],
      [700, 2085, 900, 475, "regenerative-prp.html", "Targeted PRP & Exosomes"],
      [700, 2565, 900, 500, "regenerative-nonsurgical.html", "Targeted Non-Surgical Treatments"]
    ],
    concierge: [
      [690, 1015, 900, 350, "concierge-direct.html", "Direct Physician Contact"],
      [690, 1370, 900, 385, "concierge-priority.html", "Guaranteed Priority Booking"],
      [690, 1755, 900, 335, "concierge-visits.html", "Extended Consultation Visits"],
      [690, 2095, 900, 400, "concierge-credits.html", "Annual Procedure Credits"]
    ],
    about: [
      [690, 1060, 900, 810, "about-meet.html", "Meet Dr. Alexandre"],
      [690, 1880, 900, 760, "about-research.html", "Decades of Cellular Research"],
      [690, 2645, 900, 520, "about-philosophy.html", "Diagnostic Precision Philosophy"]
    ]
  };

  function place(el, box) {
    el.style.left = (box.x / W) * 100 + "%";
    el.style.top = (box.y / H) * 100 + "%";
    el.style.width = (box.w / W) * 100 + "%";
    el.style.height = (box.h / H) * 100 + "%";
  }

  function addLink(className, box, href, label) {
    var a = document.createElement("a");
    a.className = className;
    a.href = href;
    a.setAttribute("aria-label", label);
    a.textContent = label;
    place(a, box);
    stage.appendChild(a);
    return a;
  }

  nav.forEach(function (item) {
    var box = { x: item.x, y: header.y, w: item.w, h: header.h };
    if (!menus[item.key]) {
      addLink("hot", box, item.href, item.label);
      return;
    }
    var wrap = document.createElement("div");
    wrap.className = "menu";
    place(wrap, box);
    var hit = document.createElement("a");
    hit.className = "hit";
    hit.href = item.href;
    hit.setAttribute("aria-label", item.label);
    hit.textContent = item.label;
    wrap.appendChild(hit);

    var list = document.createElement("div");
    list.className = "panel list";
    menus[item.key].forEach(function (entry) {
      if (entry[2]) {
        var branch = document.createElement("div");
        branch.className = "branch";
        branch.style.position = "relative";
        var a = document.createElement("a");
        a.href = entry[1];
        a.textContent = entry[0];
        branch.appendChild(a);
        var flyout = document.createElement("div");
        flyout.className = "flyout";
        flyout.hidden = true;
        flyout.style.display = "none";
        flyout.style.position = "absolute";
        flyout.style.top = "0";
        flyout.style.left = "100%";
        flyout.style.minWidth = "340px";
        flyout.style.padding = "6px 0";
        flyout.style.background = "#f3ece4";
        flyout.style.boxShadow = "0 16px 40px rgba(0,0,0,0.28)";
        flyout.style.zIndex = "8";
        entry[2].forEach(function (child) {
          var sub = document.createElement("a");
          sub.href = child[1];
          sub.textContent = child[0];
          flyout.appendChild(sub);
        });
        branch.appendChild(flyout);
        branch.addEventListener("mouseenter", function () {
          flyout.hidden = false;
          flyout.style.display = "block";
        });
        branch.addEventListener("mouseleave", function () {
          flyout.hidden = true;
          flyout.style.display = "none";
        });
        list.appendChild(branch);
        return;
      }
      var link = document.createElement("a");
      link.href = entry[1];
      link.textContent = entry[0];
      list.appendChild(link);
    });
    wrap.appendChild(list);
    stage.appendChild(wrap);
  });

  addLink("hot", book, "concierge.html", "Book consultation");

  if (section && sections[section]) {
    addLink("hot", { x: 228, y: 200, w: 78, h: 52 }, "index.html", "Home");
    var sec = sections[section];
    addLink("hot", { x: sec.x, y: 200, w: sec.w, h: 52 }, sec.href, section);
  }

  if (pills[page]) {
    pills[page].forEach(function (item) {
      addLink("hot pill", { x: item[0], y: item[1], w: item[2], h: item[3] }, item[4], item[5]);
    });
  }
})();
