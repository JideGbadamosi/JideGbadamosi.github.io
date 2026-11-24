/* =====================================================================
   SITE CONTENT: edit this file to update the website.
   Everything on the page is generated from this one object.
   - To add a project: copy one block in `projects` and change it.
   - To add a GitHub repo link: fill in `repo: "https://github.com/..."`.
     Leave it as "" to hide the link (e.g. course code that can't be public).
   - `diagram` picks one of the built-in drawings: "systolic", "mesi",
     "pipeline", "fifo", "robot", or "" for none.
   ===================================================================== */

window.SITE = {
  name: "Jide Gbadamosi",
  initials: "JG",
  headline: "ASIC / RTL Design & Verification · Duke ECE + CS '27",
  tagline: "I love designing hardware from the transistor up.",
  availability: [
    "Graduating May 2027",
    "Open to full-time ASIC/RTL design & verification roles from June 2027",
  ],
  location: "Durham, NC · Duke University",
  email: "babajide.gbadamosi@duke.edu",
  photo: "assets/img/headshot.jpg",
  links: {
    resume: "Babajide_Gbadamosi_Resume.pdf",
    linkedin: "https://www.linkedin.com/in/babajidegbadamosi",
    github: "https://github.com/JideGbadamosi",
  },

  about: [
    "I'm a senior at Duke studying Electrical & Computer Engineering and Computer Science, with a minor in math. I love designing hardware from the transistor up.",
    "Recently that's meant a full-custom INT8 systolic array in 65 nm, a 4-core MESI coherence system I verified across millions of random operations, and a pipelined MIPS CPU running on an FPGA.",
    "I've written RTL for a DOE radiation-detection ASIC at Brookhaven National Lab, and I now work on mixed-signal neural-recording chips in Prof. Morizio's lab.",
    "I'm looking for full-time ASIC/RTL design or verification roles starting June 2027, especially in CPUs, GPUs, memory systems and AI accelerators.",
  ],

  projects: [
    {
      id: "systolic",
      title: "CMOS VLSI MAC Systolic Array",
      date: "Fall 2026",
      team: "",
      summary:
        "A full-custom 2×2 output-stationary INT8 multiply-accumulate systolic array in 65 nm CMOS: the core compute structure behind AI accelerators.",
      metrics: [
        { value: "~15.2K", label: "transistors" },
        { value: "200 MHz", label: "at 1.2 V (target)" },
        { value: "~0.7 mW", label: "total power (target)" },
        { value: "~0.01 mm²", label: "core area (target)" },
      ],
      sections: [
        {
          heading: "Design",
          items: [
            "Fused Baugh-Wooley signed multipliers",
            "4-stage Wallace trees",
            "Carry-lookahead accumulators",
            "Pitch-matched processing elements",
          ],
        },
        {
          heading: "Verification",
          items: [
            "Spectre testbenches",
            "Python golden model",
            "Behavioral Verilog",
            "DRC/LVS-clean full-custom layout",
          ],
        },
      ],
      tools: ["Cadence Virtuoso", "Spectre", "Python", "Verilog"],
      tags: ["CMOS", "VLSI", "AI accelerator", "Full-custom layout"],
      diagram: "systolic",
      repo: "",
    },
    {
      id: "mesi",
      title: "4-Core MESI Cache Coherence System",
      date: "Fall 2026",
      team: "Team of 2",
      summary:
        "A parameterized 4-core snooping cache-coherence system in SystemVerilog, with a full verification environment.",
      metrics: [
        { value: "50%", label: "fewer bus transactions than MSI (private data)" },
        { value: "2.5M", label: "operations over 500 seeds" },
        { value: "100%", label: "legal-transition coverage" },
        { value: "10/10", label: "injected bugs caught" },
      ],
      sections: [
        {
          heading: "Design",
          items: [
            "MESI protocol",
            "Private write-back L1 caches",
            "Atomic snooping bus with round-robin arbitration",
            "Cache-to-cache transfers",
            "BusUpgr",
          ],
        },
        {
          heading: "Verification",
          items: [
            "Golden memory model",
            "Single-writer/multiple-reader (SWMR) and data-value checkers",
            "SystemVerilog Assertions",
            "Litmus tests and constrained-random traffic",
          ],
        },
      ],
      tools: ["SystemVerilog", "SVA", "Python"],
      tags: ["Computer architecture", "Cache coherence", "Design verification"],
      diagram: "mesi",
      repo: "",
    },
    {
      id: "cpu",
      title: "CPU Core Design",
      date: "Spring 2026",
      team: "",
      summary:
        "A 32-bit, 5-stage pipelined MIPS CPU in structural Verilog, running on an FPGA.",
      metrics: [
        { value: "32-bit", label: "MIPS datapath" },
        { value: "5-stage", label: "pipeline with bypassing" },
        { value: "100+", label: "MIPS assembly instructions (Smart Cashier)" },
      ],
      sections: [
        {
          heading: "Design",
          items: [
            "Register file, ALU, integer multiplier/divider, instruction decoder",
            "Bypass networks, control logic, hazard detection",
          ],
        },
        {
          heading: "Verification",
          items: [
            "Verilog testbenches in simulation",
            "Synthesized to an FPGA with Vivado",
            "MIPS assembly test programs confirming pipelining, hazard resolution and memory-mapped I/O",
          ],
        },
        {
          heading: "Extension: “Smart Cashier”",
          items: [
            "Keyboard, VGA and UART over memory-mapped I/O",
            "100+ instructions of MIPS assembly for change-making and inventory logic",
            "Python SVM bill classifier",
          ],
        },
      ],
      tools: ["Verilog", "Vivado", "MIPS Assembly", "Python"],
      tags: ["CPU", "Pipelining", "FPGA"],
      diagram: "pipeline",
      repo: "",
    },
    {
      id: "fifo",
      title: "Asynchronous FIFO with Clock-Domain Crossing",
      date: "2026",
      team: "",
      summary:
        "A dual-clock asynchronous FIFO in SystemVerilog with Gray-code pointers and 2-flop synchronizers.",
      metrics: [
        { value: "50K", label: "transfers, 0 mismatches" },
        { value: "6", label: "clock-ratio scenarios" },
        { value: "440", label: "cells (Yosys)" },
        { value: "170", label: "flip-flops" },
      ],
      sections: [
        {
          heading: "Design",
          items: ["Gray-code read/write pointers", "2-flop synchronizers"],
        },
        {
          heading: "Verification",
          items: [
            "SystemVerilog Assertions",
            "6 clock-ratio scenarios",
            "50,000 transfers with 0 mismatches",
          ],
        },
        {
          heading: "Synthesis",
          items: ["Yosys: 440 cells and 170 flip-flops"],
        },
      ],
      tools: ["SystemVerilog", "SVA", "Yosys"],
      tags: ["CDC", "RTL", "Verification"],
      diagram: "fifo",
      repo: "",
    },
    {
      id: "robot",
      title: "Robotic System Design",
      date: "Fall 2024",
      team: "",
      summary:
        "Embedded hardware and C++ firmware for a multi-sensor Arduino robot. I led board bring-up and lab validation of signal and power stability.",
      metrics: [
        { value: "90%", label: "task accuracy" },
        { value: "2nd", label: "place, Duke Integrated Design Challenge" },
      ],
      sections: [
        {
          heading: "My role",
          items: [
            "Led board bring-up",
            "Lab validation of signal and power stability",
          ],
        },
      ],
      tools: ["Arduino", "C++"],
      tags: ["Embedded", "Hardware bring-up"],
      diagram: "robot",
      repo: "",
    },
  ],

  experience: [
    {
      role: "Research Assistant",
      org: "Integrated Mixed-Signal Circuits & Systems Lab",
      detail: "Prof. James Morizio · Duke University",
      location: "Durham, NC",
      dates: "Oct 2026 – Present",
      current: true,
      bullets: [
        "Design, simulate and lay out mixed-signal CMOS IC blocks for multi-channel neural recording.",
        "Develop digital control logic for analog front-end multiplexers.",
        "Verify layouts with DRC/LVS and post-layout parasitic extraction.",
      ],
    },
    {
      role: "Technology Architecture Analyst",
      org: "Accenture",
      detail: "",
      location: "San Francisco, CA",
      dates: "Jun 2026 – Aug 2026",
      bullets: [
        "Wrote 7 system specifications for a Fortune 500 Salesforce transformation, turning unclear client requirements into testable acceptance criteria.",
        "Modeled a quoting engine's rule-based state logic and validated it against edge cases.",
      ],
    },
    {
      role: "Innovation Fellow",
      org: "Brookhaven National Laboratory",
      detail: "U.S. Department of Energy",
      location: "Long Island, NY",
      dates: "Aug 2025 – Nov 2025",
      bullets: [
        "Designed, debugged and extended structural Verilog RTL for the control logic and readout paths of SIRENA, a DOE radiation-detection ASIC fabricated in 65 nm CMOS with self-cascoded FET technology.",
        "Ran testbenches to validate control and readout. Traced chip-level schematics to evaluate SIRENA's asynchronous architecture and system-level behavior.",
        "Evaluated SIRENA's viability for space radiation, medical imaging and nuclear detection based on its ASIC performance.",
      ],
    },
  ],

  education: {
    school: "Duke University",
    college: "Pratt School of Engineering",
    location: "Durham, NC",
    dates: "2024 – May 2027 (expected)",
    degrees: [
      "B.S.E. Electrical & Computer Engineering",
      "B.S. Computer Science",
      "Minor in Mathematics",
    ],
    coursework: [
      {
        group: "Hardware",
        items: ["CMOS/VLSI Design", "Digital Systems", "Computer Architecture", "Microelectronic Devices"],
      },
      {
        group: "Theory & CS",
        items: [
          "Data Structures & Algorithms",
          "Design & Analysis of Algorithms",
          "Systems and Signals",
          "EM Fields and Waves",
          "Quantum Engineering",
        ],
      },
    ],
  },

  skills: [
    { group: "HDLs", items: ["Verilog", "SystemVerilog", "SystemVerilog Assertions (SVA)"] },
    {
      group: "Verification",
      items: ["Constrained-random testing", "Golden-model checking", "Litmus tests", "Functional coverage"],
    },
    { group: "Languages", items: ["Python", "C++", "MATLAB", "MIPS Assembly"] },
    { group: "Tools", items: ["Cadence Virtuoso", "Spectre", "Xilinx Vivado", "Yosys", "Git"] },
    {
      group: "Areas",
      items: [
        "RTL design",
        "Design verification",
        "Microarchitecture",
        "Cache coherence (MESI)",
        "Pipelined CPUs",
        "Clock-domain crossing",
        "CMOS/VLSI",
        "Full-custom layout (DRC/LVS, PEX)",
      ],
    },
  ],

  leadership: {
    role: "Project Director",
    org: "Duke University Transfer Orientation",
    dates: "Oct 2025 – Aug 2026",
    metrics: [
      { value: "15", label: "member team directed" },
      { value: "$26K", label: "budget over 10 months" },
      { value: "90+", label: "transfer students" },
      { value: "7", label: "campus departments" },
    ],
    bullets: [
      "Planned and ran orientation end-to-end for 90+ transfer students.",
      "Interviewed, selected and mentored Orientation Leaders, and coordinated with 7 campus departments.",
    ],
  },
  activities: ["NSBE (National Society of Black Engineers)", "Theta Tau Engineering Society", "Duke Rugby"],
  interests: ["Hiking", "Cinematography", "Track & field", "Table tennis", "Chess"],

  lastUpdated: "November 2026",
};
