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
      ["Minimally Invasive Spine Procedures", "treatments-spine.html"],
      ["Targeted Pain Injections & Nerve Therapies", "treatments-nerve-blocks.html", [
        ["BVNA (Basivertebral Nerve Ablation)", "treatments-nerve-blocks.html"],
        ["MILD (Minimally Invasive Lumbar Decompression)", "treatments-nerve-blocks.html"],
        ["Minuteman", "treatments-nerve-blocks.html"],
        ["Kyphoplasty", "treatments-nerve-blocks.html"],
        ["Sacroiliac (SI) Joint Fusion", "treatments-nerve-blocks.html"]
      ]],
      ["Epidural", "treatments.html"],
      ["Joint Injections", "treatments.html"],
      ["RFA (Radiofrequency Ablation)", "treatments.html"],
      ["SCS (Spinal Cord Stimulator)", "treatments.html"],
      ["PNS (Peripheral Nerve Stimulator)", "treatments.html"],
      ["DRG (Dorsal Root Ganglion)", "treatments.html"]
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
    concerns: {
      y: 704, h: 58,
      items: [
        [228, 206, "concerns-spine.html", "Spine & Back Pain"],
        [434, 292, "concerns-joint.html", "Joint & Musculoskeletal Pain"],
        [728, 336, "concerns-nerve.html", "Complex Nerve Pain & Neuropathy"],
        [1064, 326, "concerns-migraines.html", "Chronic Migraines & Headaches"],
        [1390, 310, "concerns-sports.html", "Sports Injury & Athletic Recovery"]
      ]
    },
    treatments: {
      y: 704, h: 58,
      items: [
        [228, 230, "treatments-discseel.html", "Discseel Procedure"],
        [448, 350, "treatments-spine.html", "Minimally Invasive Spine Procedures"],
        [788, 330, "treatments-nerve-blocks.html", "Nerve Blocks & Neuromodulation"],
        [1110, 260, "treatments-migraine-shield.html", "Migraine Shield Treatment"],
        [1360, 360, "treatments-performance.html", "Performance & Longevity Treatments"]
      ]
    },
    regenerative: {
      y: 704, h: 58,
      items: [
        [240, 200, "regenerative-pioneer.html", "Pioneer Authority"],
        [448, 324, "regenerative-tissue.html", "Targeted Cellular & Tissue Repair"],
        [776, 274, "regenerative-prp.html", "Targeted PRP & Exosomes"],
        [1048, 350, "regenerative-nonsurgical.html", "Targeted Non-Surgical Treatments"]
      ]
    },
    concierge: {
      y: 708, h: 60,
      items: [
        [228, 252, "concierge-direct.html", "Direct Physician Contact"],
        [484, 290, "concierge-priority.html", "Guaranteed Priority Booking"],
        [784, 290, "concierge-visits.html", "Extended Consultation Visits"],
        [1084, 276, "concierge-credits.html", "Annual Procedure Credits"]
      ]
    },
    about: {
      y: 694, h: 58,
      items: [
        [214, 236, "about-meet.html", "Meet Dr. Alexandre"],
        [454, 306, "about-research.html", "Decades of Cellular Research"],
        [764, 330, "about-philosophy.html", "Diagnostic Precision Philosophy"]
      ]
    }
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
      var a = document.createElement("a");
      a.href = entry[1];
      a.textContent = entry[0];
      list.appendChild(a);
      if (entry[2]) {
        entry[2].forEach(function (child) {
          var sub = document.createElement("a");
          sub.className = "child";
          sub.href = child[1];
          sub.textContent = child[0];
          list.appendChild(sub);
        });
      }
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
    var group = pills[page];
    group.items.forEach(function (item) {
      addLink("hot pill", { x: item[0], y: group.y, w: item[1], h: group.h }, item[2], item[3]);
    });
  }
})();
