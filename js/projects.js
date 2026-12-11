/* =====================================================================
   projects.js — ALL of the site's content lives in this one file.
   ---------------------------------------------------------------------
   The pages (index.html and project.html) contain no project text of
   their own. js/render.js reads the two objects below (SITE and
   PROJECTS) and builds the pages from them. To change the site, edit
   this file only.

   HOW TEXT WORKS
   - Every text field is a plain string in quotes: "like this".
   - Fields that can hold more than one paragraph are lists:
       [ "First paragraph.", "Second paragraph." ]
   - Any text containing [WRITE: ...] is a placeholder. It shows on the
     site with a yellow highlight so you can't miss it. Replace the whole
     [WRITE: ...] (brackets included) with your own words.
   - To hide an optional field, leave it empty: "" or [].
   - If your text contains a straight double quote ("), put a backslash
     in front of it: \"  (curly quotes “ ” need nothing).
   - Every { ... } block except the last one in a list needs a comma
     after its closing brace.

   WHO WROTE WHAT
   - Descriptions, role, results and captions are yours. On Dec 10, 2026
     they were edited to apply the RSI reviewer feedback (Lynne's
     suggested wording for the two home cards, the intro and the Manta
     problem sentence; unit, spelling and grammar fixes on all pages).
   - Facts only you know are [WRITE: ...] placeholders.
   - The "alt" text on photos was drafted by Claude as plain
     descriptions of what is visible.
   - Section headings ("My role", "Results", ...) are page labels in
     js/render.js; a project can rename one with its "headings" field.
   ===================================================================== */


/* ---------------------------------------------------------------------
   SITE — your name, school, intro, and skills (shown on the home page)
   --------------------------------------------------------------------- */
const SITE = {
  name: "Shalin Thosani",
  grade: "11th grade",
  school: "Shady Side Academy",

  // Contact shown in the header. Leave "" to hide.
  email: "shalin.thosani@gmail.com",

  // Your short intro for the top of the home page (list of paragraphs).
  intro: [
    "Hi! I'm Shalin, a high school junior who enjoys building just about anything. I design and build robots and engineering systems, and I'm currently building combat robots."
  ],

  // Skills section. Each group has a heading and a list of items.
  // Group headings are just labels; rename or regroup them freely.
  skills: [
    {
      group: "Design and analysis",
      items: ["Fusion 360 CAD", "Fusion 360 CAM", "Finite element analysis"]
    },
    {
      group: "Fabrication",
      items: [
        "Tormach 770M CNC mill",
        "Epilog Fusion Pro laser cutters",
        "Bambu Lab 3D printers",
        "Spot welding",
        "Soldering"
      ]
    },
    {
      group: "Programming",
      items: ["Java", "JavaScript", "HTML", "CSS"]
    }
  ]
};


/* ---------------------------------------------------------------------
   PROJECTS — one entry per project, in the order they appear on the
   home page. To add a project, copy a whole { ... } block, paste it
   at the end of the list, and change the values. (Full steps are in
   the guide.)

   FIELDS                                           shown where
   id         short, lowercase, no spaces           page address:
              (project.html?id=biohazard)           project.html?id=...
   title      project name                          card + page title
   dates      e.g. "July 2025 – ongoing"            card + page
   teamType   e.g. "Team project", "Solo project"   card + page
   status     e.g. "Awaiting competition" ("" hides) card + page
   summary    one or two lines                      home page card only
   overview   paragraphs                            top of project page
   role       paragraphs: your specific role        "My role"
   problem    paragraphs                            "The problem"
   extraSections  optional extra sections, each     after "The problem"
              { heading: "...", text: ["..."] }      (add after: "built" to
                                                    place it after that section)
   headings   optional heading renames for this project, e.g.
              { built: "Design" }
   built      paragraphs                            "What I designed and built"
   results    list, one result per entry            "Results"
   tools      list of tools/languages               "Tools and languages"
   toolsNote  optional sentence under the tags
   sectionNotes  optional small note shown under a section heading,
              e.g. { problem: "...", built: "..." }  For an extra
              section, use its heading as the key.
   photos     list; the FIRST photo is the big one at the top of the
              project page and the picture on the home page card.
                src      path to the file in the images folder
                alt      description for screen readers (required)
                caption  your caption ("" hides it)
                credit   photographer's name ("" if you took it)
   videos     list of YouTube videos
                youtubeId  the code after "youtu.be/", "shorts/" or "v="
                title      short label shown under the video
                vertical   true for YouTube Shorts, false otherwise
   --------------------------------------------------------------------- */
const PROJECTS = [

  /* =========================== BIOHAZARD =========================== */
  {
    id: "biohazard",
    title: "Biohazard",
    dates: "July 2025 – ongoing",
    teamType: "Team project",
    status: "",

    summary: "Captain and manufacturing specialist for a 15 lb combat robot built for BotsIQ. Won the Coolest Bot award in a 90-team regional field (2026) and placed third of 21 at the Electoral College Clash (2026).",

    overview: [],

    role: [
      "This was a team project. I was a captain of the team, and my formal title was manufacturing specialist. I worked on machine parts for the robot and on pit repairs. I also ordered parts from outside machine shops, sending engineering drawings and CAD files to gather quotes before deciding on a vendor.",
      "I specifically worked with engineering and fabricating robot components using Fusion 360 CAD and CAM software, CNC mills, 3D printers, and laser cutters, as well as spot welding of cells to create battery packs."
    ],

    problem: [
      "Biohazard had to be under the strict 15 lb weight limit, while having a good balance of durability, drive power, and weapon power. Additionally, it was the first year of the team, so budgeting was crucial."
    ],

    extraSections: [],

    built: [
      "Biohazard is a 15 lb combat robot of the beater-bar archetype, meaning it has a wide vertical spinner in a roughly rectangular shape optimized to launch our opponents upwards, dealing damage both by raw impact and from “fall damage.” Biohazard is 4WD, running on a custom-welded 6S1P lithium-ion battery pack. The robot was designed using finite element analysis to provide the most sound construction; it was used on the frame and weapon to optimize the strength-to-weight ratio. The core frame panels are two black UHMW panels that were CNC milled, and the front, back, and bottom panels are CNC milled 7075-T6 aluminum, machined by myself. Biohazard’s weapon is S7 tool steel heat treated to 57 ± 1 HRC. The outer armor was either 3D-printed TPU, or a combination of that and 6061 aluminum depending on the configuration. Biohazard has two “ground game” packages: a front wedge intended to deflect horizontally spinning blades, and front forks to corral vertical spinning opponents."
    ],

    results: [
      "Won the Coolest Bot award in a 90-team BotsIQ regional field (2026).",
      "Placed third of 21 at the Electoral College Clash (2026)."
    ],

    tools: [
      "Fusion 360 CAD",
      "Fusion 360 CAM",
      "Finite element analysis",
      "Tormach 770M CNC mill",
      "Epilog Fusion Pro laser cutters",
      "Bambu Lab 3D printers",
      "Spot welding"
    ],
    toolsNote: "",

    sectionNotes: {},

    photos: [
      {
        src: "images/biohazard/biohazard-glamor-shot.jpg",
        alt: "Biohazard, a black and green combat robot with a wide rectangular spinning bar at the front, sitting on a scratched arena floor.",
        caption: "Biohazard in a test box",
        credit: "Liam Cowan"
      },
      {
        src: "images/biohazard/biohazard-fight-sparks.jpg",
        alt: "Biohazard striking an opponent robot in the arena, throwing a shower of sparks, with event staff watching behind the arena wall.",
        caption: "Biohazard's weapon colliding with an opponent's weapon",
        credit: "Liam Cowan"
      },
      {
        src: "images/biohazard/biohazard-pit-repair.jpg",
        alt: "Close-up of hands using a rotary tool with a cutting disc on a robot part, sending sparks across the frame, during pit repairs.",
        caption: "Grinding the head of a stripped screw for removal",
        credit: ""
      },
      {
        src: "images/biohazard/biohazard-wheel-casting.jpg",
        alt: "Hands using a syringe to fill black 3D-printed wheel hubs with green casting material.",
        caption: "Pouring polyurethane rubber to cast Biohazard's wheels",
        credit: ""
      },
      {
        src: "images/biohazard/biohazard-post-match-damage.jpg",
        alt: "Top-down view of Biohazard after a match, showing worn green armor, the carbon fiber top panel, and the front forks.",
        caption: "Biohazard post-match damage photo",
        credit: ""
      }
    ],

    videos: [
      { youtubeId: "9lLw-k0HGz0", title: "Biohazard destroying an opponent", vertical: true },
      { youtubeId: "yU0q-fPtp-8", title: "A prelims fight video", vertical: false },
      { youtubeId: "Q758rCtoVCs", title: "Biohazard quickly winning by KO", vertical: false }
    ]
  },


  /* ============================= LUKE! ============================= */
  {
    id: "luke",
    title: "Luke!",
    dates: "August 2026 – ongoing",
    teamType: "Partner project",
    status: "Awaiting competition",

    summary: "I designed and built a 3 lb combat robot for the BotsIQ competition, to compete in 2027.",

    overview: [],

    role: [
      "This project is a partner effort between my teammate and me: my partner assisted with casting wheels and soldering the wiring harness, and is the driver for our robot in competitions. I was directly responsible for the design and fabrication of the robot itself. I designed and built a 3 lb combat robot for the BotsIQ competition, to compete in 2027. I specifically designed it in Fusion 360, and 3D printed, soldered, and laser cut the components as needed for fabrication."
    ],

    problem: [
      "Luke! needed to be as durable as possible while adhering to the 3 lb weight limit. Additionally, it had to be able to supply enough drive power to corral opponents without giving up too much weapon power."
    ],

    extraSections: [],

    built: [
      "Luke! is a two-wheel-drive, AR500-forked undercutter with a titanium front wedge, and is intended to corral opponents into the arena walls and use its AR500 steel weapon blade to grind into the lower set parts of its opponents, such as the wheels. The frame of Luke! is 3D-printed thermoplastic polyurethane, allowing it to take hits and spring back into place without shattering. The frame also has hardened steel hex standoffs running through it to increase rigidity and hold the top and bottom carbon-fiber panels in place. The weapon is belt-driven by an HTD5M belt running from a 12T pulley to a flat belt groove, allowing it to slip under high impacts rather than transfer the impact force back into the 2812-1300kV weapon motor, all powered by a 4S 1100mAh LiPo battery. Luke! is two-wheel drive, powered by two 650 kV gearmotors with 5:1 reduction for maximal torque."
    ],

    // No results yet; the status above ("Awaiting competition") shows instead.
    // After competing, add results here, e.g. [ "your result" ].
    results: [],

    tools: [
      "Fusion 360",
      "3D printing",
      "Soldering",
      "Laser cutting"
    ],
    toolsNote: "",

    sectionNotes: {},

    photos: [
      {
        src: "images/luke/luke-internals.jpg",
        alt: "Luke! from above with the lid off, showing the green 3D-printed frame, two drive motors, wiring, the battery, and the steel weapon blade on its hub.",
        caption: "The internals of Luke!",
        credit: ""
      },
      {
        src: "images/luke/luke-top-weapon.jpg",
        alt: "Top view of Luke! on a workbench: green 3D-printed frame with two wheels, two pairs of steel forks, and a curved steel weapon blade.",
        caption: "The underbelly of Luke!, showing the weapon's path",
        credit: ""
      },
      {
        src: "images/luke/luke-weapon-blade.jpg",
        alt: "The curved steel weapon blade on its own, with a scalloped center hole, lying on a wooden bench.",
        caption: "The weapon blade",
        credit: ""
      },
      {
        src: "images/luke/luke-weapon-hub-parts.jpg",
        alt: "Weapon hub parts laid out on a bench: a black mounting plate, two bearings, spacers, a shaft, a nut, and an aluminum hub.",
        caption: "The elements of the weapon stack",
        credit: ""
      },
      {
        src: "images/luke/luke-side-view.jpg",
        alt: "Side view of Luke! on the edge of a workbench, showing the green frame, a wheel, and the steel forks at the front.",
        caption: "A side view of the forks",
        credit: ""
      }
    ],

    videos: [
      { youtubeId: "0xIWu420Ckk", title: "Luke! systems testing", vertical: true }
    ]
  },


  /* ========================== MANTA FILTER ========================== */
  {
    id: "manta-filter",
    title: "Manta Filter",
    dates: "May 2026 – ongoing",
    teamType: "Team project (3 members)",
    status: "Awaiting submission",

    summary: "A filter for Pittsburgh's combined sewer overflows, which send untreated sewage into the rivers during heavy rain.",

    overview: [
      "The group designed a filter for Pittsburgh's combined sewer overflows, which send untreated sewage into the rivers during heavy rain. The project is intended for submission in the Biomimicry Youth Design Challenge."
    ],

    role: [
      "This project was a trio effort, where I was responsible for prototyping, testing, and ideation of the project."
    ],

    problem: [
      "In the greater Pittsburgh area, heavy rain causes combined sewer systems to overflow into the Allegheny, Monongahela, and Ohio Rivers. The problem we addressed was how to mitigate the health and environmental risks of the combined overflow without the need for a significant infrastructure overhaul."
    ],

    extraSections: [
      {
        // after: "built" places this section right after "Design".
        heading: "Testing",
        after: "built",
        text: [
          "No numerical data was collected. At the end of the test, the filter was still able to maintain laminar flow while filtering out particulates."
        ]
      },
      {
        heading: "Inspired by nature",
        text: [
          "Our solution draws from two biological models. The primary inspiration is the manta ray feeding gullet, which uses slotted, hook-like filter ridges to separate plankton from water passing through at high volume. We scaled up this geometry so the slots catch solid waste particles while letting clean water flow through with minimal resistance. The bioadhesive sealant fixing the structure to the concrete bulkhead is inspired by the Eastern Oyster's method of cementing itself to rocks. This adhesive layer stays hidden from view at a glance, and it is intended to increase long-term operational efficiency by reducing ammonia corrosion along the concrete bulkhead."
        ]
      }
    ],

    built: [
      "The Manta Filter is a system inspired by manta ray feeding and Eastern Oyster adhesive strategies to mitigate human waste dumped into Pittsburgh's rivers during rainstorms. Traditional screen filters clog quickly and filter slowly. Our design uses slotted globular structures modeled on manta ray gullets, which filter plankton from large volumes of water rapidly. The filter has easily cleanable cartridges for sanitary waste treatment and disposal. It seals to the concrete bulkhead with anchor bolts aided by a waterproof bioadhesive inspired by Eastern Oysters that is intended to withstand seasonal and temperature changes even when dry. A solar-powered UV system is intended to disinfect the output."
    ],

    // No results yet; the status above ("Awaiting submission") shows instead.
    results: [],

    tools: [
      "3D printers",
      "Fusion 360 CAD"
    ],
    toolsNote: "",

    // Rename a section heading for this project only.
    headings: { built: "Design" },

    // These three sections are the team's BYDC answers.
    sectionNotes: {
      problem: "Written by the team for our BYDC submission.",
      "Inspired by nature": "Written by the team for our BYDC submission.",
      built: "Written by the team for our BYDC submission."
    },

    photos: [
      {
        src: "images/manta-filter/manta-filter-in-stream.jpg",
        alt: "The gray 3D-printed Manta Filter prototype set between mossy rocks in a stream, with water pouring out through its slotted front.",
        caption: "A scale testing apparatus",
        credit: ""
      },
      {
        src: "images/manta-filter/manta-filter-closeup.jpg",
        alt: "Close-up of the filter's slotted front cartridge, held on with bolts, with water flowing out underneath.",
        caption: "Filter close-up",
        credit: ""
      },
      {
        src: "images/manta-filter/manta-filter-wide.jpg",
        alt: "Wide view of the prototype set into a wall of stacked stones in a shallow stream.",
        caption: "The testing environment",
        credit: ""
      },
      {
        src: "images/manta-filter/manta-filter-adjusting.jpg",
        alt: "A hand using a small screwdriver on the filter's bolted front cartridge, mounted on a gray model bulkhead indoors.",
        caption: "Disassembling after testing",
        credit: ""
      },
      {
        src: "images/manta-filter/manta-filter-cartridge-removed.jpg",
        alt: "The filter cartridge removed from its housing after testing, with leaves and debris caught in its slots.",
        caption: "Post-testing analysis",
        credit: ""
      }
    ],

    videos: [
      { youtubeId: "6-3b8tmcYcE", title: "Submission video", vertical: false }
    ]
  }

];
