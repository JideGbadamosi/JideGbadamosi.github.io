/* =====================================================================
   SITE CONTENT: edit this file to update the website.
   Everything on the page is generated from this one object.
   - To add a project: copy one block in `projects` and change it.
   - To add a GitHub repo link: fill in `repo: "https://github.com/..."`.
     Leave it as "" to hide the link (e.g. course code that can't be public).
   - `diagram` picks one of the built-in drawings: "mesi", "pipeline",
     "fifo", "robot", or "" for none.
   - `cover` (optional) is the photo shown on the project's card.
   - `photos` and `figures` (optional) are galleries on the project page:
     { src: "assets/img/...", caption: "..." }.
   - Or use `galleries` for custom titles:
     [{ title, fit: "cover" | "contain", dark: true/false, items: [...] }].
   ===================================================================== */

window.SITE = {
  name: "Jide Gbadamosi",
  initials: "JG",
  subtitle: "electrical & computer engineer, RTL designer, researcher",
  location: "Durham, NC",
  email: "babajide.gbadamosi@duke.edu",
  photo: "assets/img/headshot.jpg",
  links: {
    linkedin: "https://www.linkedin.com/in/babajidegbadamosi",
    github: "https://github.com/JideGbadamosi",
    resume: "Babajide_Gbadamosi_Resume.pdf",
  },

  bio:
    "Senior at Duke studying ECE and CS, with a minor in math. Research assistant in Prof. Morizio's mixed-signal IC lab, and previously wrote RTL for a radiation-detection ASIC at Brookhaven National Lab. Interested in CPUs, GPUs, memory systems and AI accelerators.",

  projects: [
    {
      id: "cashier",
      title: "Smart Cashier on a Pipelined CPU",
      date: "Fall 2026",
      team: "Team of 2",
      summary:
        "A cashier system running on our 5-stage pipelined CPU on a Nexys A7 FPGA. Type a price, hold bills up to a camera, and the CPU adds up the payment and shows the change on a VGA monitor.",
      cover: "assets/img/cashier/demo-change.jpg",
      metrics: [
        { value: "$1 · $5 · $20", label: "bills recognized by camera" },
        { value: "115", label: "assembly instructions run by the CPU" },
        { value: "25 MHz", label: "CPU, VGA and UART clock" },
        { value: "57,600", label: "baud USB-UART link" },
      ],
      sections: [
        {
          heading: "Hardware",
          items: [
            "Memory-mapped I/O: keyboard and camera mailboxes plus 8 display registers on the CPU's load/store bus, so no new opcodes",
            "Keyboard: PS/2 decoder with repeat filtering, and a toggle bit plus 2-flop synchronizer to cross from 100 MHz to the 25 MHz CPU clock",
            "UART: AMD AXI UART Lite IP read by a custom 5-state AXI adapter",
            "VGA: double-dabble binary-to-BCD and a pipelined character renderer",
            "Clocking (25 and 100 MHz), reset, and pin and timing constraints",
          ],
        },
        {
          heading: "Software",
          items: [
            "Cashier program: 115 assembly instructions on the 5-stage pipelined CPU for price entry, payment totals and change",
            "Camera app in Python: OpenCV capture, a pretrained bill-recognition model, and one byte per bill over pySerial",
          ],
        },
        {
          heading: "How it works",
          items: [
            "Type a price on the keyboard",
            "Hold a bill up to the camera; its value goes to the FPGA over USB-UART",
            "The CPU adds it to the total and, once paid, works out change in $20s, $5s and $1s",
            "The VGA monitor shows price, paid, balance, change and which bills to hand back",
          ],
        },
        {
          heading: "Testing",
          items: [
            "Tested each block on its own, then the full path from camera to screen",
            "$1, $5 and $20 camera captures all updated the total over UART on hardware",
            "11 instruction-level assembly scenarios and 15 Python checks passed",
          ],
        },
      ],
      photos: [
        { src: "assets/img/cashier/demo-change.jpg", caption: "Demo: a $7 sale paid with a $20. The screen shows $13 change as two $5s and three $1s." },
        { src: "assets/img/cashier/jide-lab.jpg", caption: "In the lab with the finished system." },
        { src: "assets/img/cashier/demo-setup.jpg", caption: "The full setup: Mac running the camera app, VGA monitor, bills and the Nexys A7." },
        { src: "assets/img/cashier/jide-notes.jpg", caption: "Going through our hand-drawn design notes." },
        { src: "assets/img/cashier/fpga-board.jpg", caption: "The Nexys A7-100T running our CPU." },
        { src: "assets/img/cashier/board-monitor.jpg", caption: "FPGA and VGA monitor on the bench." },
        { src: "assets/img/cashier/bench.jpg", caption: "Mac, bills, board and monitor during testing." },
        { src: "assets/img/cashier/power-supply.jpg", caption: "Bench supply powering the board, so it stays programmed when the USB cable moves to the Mac." },
      ],
      figures: [
        { src: "assets/img/cashier/bill-to-paid.jpg", caption: "How a $20 bill becomes PAID: camera, recognition, Python, UART, the CPU's mailbox, then assembly." },
        { src: "assets/img/cashier/module-map.jpg", caption: "Module map: the keyboard, camera and screen paths around the CPU." },
        { src: "assets/img/cashier/system-diagram.png", caption: "Main connections between the Mac, keyboard, FPGA and VGA monitor." },
        { src: "assets/img/cashier/states.png", caption: "The three states the cashier program steps through." },
        { src: "assets/img/cashier/uart-path.png", caption: "Path of one byte from the Mac to the CPU's mailbox." },
      ],
      tools: ["Verilog", "Vivado", "Nexys A7 FPGA", "Assembly", "Python", "OpenCV", "AXI UART Lite"],
      tags: ["FPGA", "Memory-mapped I/O", "Clock-domain crossing", "VGA"],
      diagram: "",
      repo: "",
    },
    {
      id: "systolic",
      title: "CMOS VLSI MAC Systolic Array",
      date: "Fall 2026",
      team: "Team of 3",
      summary:
        "A full-custom 4×4 INT8 multiply-accumulate systolic array in 65 nm CMOS: 16 processing elements doing the core math behind AI accelerators, laid out by hand and running at 800 MHz.",
      cover: "assets/img/systolic/pe-layout.jpg",
      coverFit: "contain",
      metrics: [
        { value: "76,752", label: "transistors (4,797 per PE)" },
        { value: "800 MHz", label: "at 1.0 V, worst-case inputs" },
        { value: "30.0 mW", label: "total power, post-layout" },
        { value: "2.34 pJ", label: "energy per multiply-accumulate" },
        { value: "0.05 mm²", label: "array area (237 × 211 µm)" },
        { value: "11 / 11", label: "test cases passed on all 16 PEs" },
      ],
      sections: [
        {
          heading: "Design",
          items: [
            "16 processing elements, each with a signed 8×8 Wallace-tree multiplier, an 18-bit accumulator and A/B operand registers",
            "Output-stationary dataflow: matrix A moves right, matrix B moves down, and every PE keeps its own sum",
            "Baugh-Wooley signed multiplication with the accumulate fused into the tree as a 9th row, so each cycle needs one carry-propagate adder instead of two",
            "Wallace tree reduces 9 rows to 2 in 4 full-adder stages, where a plain array would need 7",
            "18-bit accumulator built from five 4-bit carry-lookahead adders",
          ],
        },
        {
          heading: "Layout",
          items: [
            "Full-custom layout in Cadence Virtuoso, with pitch-matched processing elements tiled into the array",
            "M7/M8 power grid across the whole array",
            "DRC clean and LVS correct with Calibre; parasitics extracted with Calibre PEX (441,994 parasitic capacitors)",
          ],
        },
        {
          heading: "Verification",
          items: [
            "Spectre testbench with 11 test cases, including reset, identity matrix, largest positive and negative products, and random matrices",
            "Worst case (−128 × −128) works at 800 MHz; frequency sweeps checked for bit failures",
            "Passes at 800 MHz across 0–105 °C",
            "Post-layout power: 30.0 mW in normal use, 36.0 mW worst case and 0.22 mW leakage, with 89% going to the multiply-add logic",
          ],
        },
      ],
      galleries: [
        { title: "Layout", fit: "contain", dark: true, items: [
            { src: "assets/img/systolic/top-layout-io.jpg", caption: "Full 4×4 array layout with the input and clock pins." },
            { src: "assets/img/systolic/top-layout.jpg", caption: "Top-level layout in Cadence Virtuoso." },
            { src: "assets/img/systolic/pe-layout.jpg", caption: "One processing element: partial-product generator, Wallace tree, 18-bit accumulator and the A/B operand registers." },
            { src: "assets/img/systolic/array-layout.jpg", caption: "The 16 processing elements tiled into the array." },
            { src: "assets/img/systolic/power-routing.jpg", caption: "Power routing: M7 rails run vertically and M8 rails horizontally across the array." },
            { src: "assets/img/systolic/pp-layout.jpg", caption: "Partial-product generator layout, one row per bit of B." },
            { src: "assets/img/systolic/wallace-layout.jpg", caption: "Wallace tree layout, made mostly of full and half adders." },
            { src: "assets/img/systolic/acc-layout.jpg", caption: "18-bit accumulator: five stacked carry-lookahead adders and the accumulator register." },
        ] },
        { title: "Schematics & results", fit: "contain", items: [
            { src: "assets/img/systolic/block-diagram.png", caption: "Block diagram: A values flow right, B values flow down, and each PE keeps its own running sum." },
            { src: "assets/img/systolic/top-schematic.png", caption: "Top-level schematic of the 4×4 array." },
            { src: "assets/img/systolic/wallace-schematic.png", caption: "Wallace tree schematic: all partial products plus ACC in, sum and carry out." },
            { src: "assets/img/systolic/cla-schematic.png", caption: "4-bit carry-lookahead adder schematic." },
            { src: "assets/img/systolic/acc-schematic.png", caption: "18-bit accumulator and output register schematic." },
            { src: "assets/img/systolic/testbench.png", caption: "Spectre testbench with the matrix input sources." },
            { src: "assets/img/systolic/waveforms.png", caption: "Simulation waveforms from the test cases." },
            { src: "assets/img/systolic/test-cases.png", caption: "All 11 test cases pass on all 16 processing elements." },
            { src: "assets/img/systolic/drc.png", caption: "Calibre DRC run on the full array." },
            { src: "assets/img/systolic/lvs.png", caption: "LVS: layout matches the schematic (CORRECT)." },
            { src: "assets/img/systolic/temperature.png", caption: "Temperature corners: the top bit still switches correctly at 800 MHz from 0 °C to 105 °C." },
            { src: "assets/img/systolic/power.png", caption: "Post-layout supply current for normal and worst-case inputs." },
            { src: "assets/img/systolic/area.png", caption: "Area breakdown: 64% logic cells, 20% wiring overhead, 16% filler and tie cells." },
        ] },
      ],
      tools: ["Cadence Virtuoso", "Spectre", "ADE", "Calibre DRC/LVS/PEX"],
      tags: ["CMOS", "VLSI", "AI accelerator", "Full-custom layout"],
      diagram: "",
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
        { value: "FPGA", label: "synthesized with Vivado" },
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
          heading: "Used in",
          items: ["Runs the Smart Cashier final project: see its page for photos and details"],
        },
      ],
      tools: ["Verilog", "Vivado", "MIPS Assembly"],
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
        "An autonomous Arduino robot for Duke's Integrated Design Challenge. It follows a track, stops at each hash mark, uses ultrasound to find the target object, and shares results over XBee radio with four other robots before showing every team's result on an LCD.",
      cover: "assets/img/robot/top.jpg",
      photos: [
        { src: "assets/img/robot/top.jpg", caption: "Top view on the IDC track: Arduino and BOE Shield breadboard, XBee adapter and wiring." },
        { src: "assets/img/robot/on-track.jpg", caption: "Following the line on the track." },
        { src: "assets/img/robot/front.jpg", caption: "Front view on the track." },
        { src: "assets/img/robot/side.jpg", caption: "Side view during a run." },
        { src: "assets/img/robot/lcd.jpg", caption: "The serial LCD that shows every team's results at the end of a run." },
        { src: "assets/img/robot/kit.jpg", caption: "The robot and its kit: BOE Shield-Bot, serial LCD, QTI line sensors, XBee adapter and jumper wires." },
      ],
      metrics: [
        { value: "90%", label: "task accuracy" },
        { value: "2nd", label: "place, Duke Integrated Design Challenge" },
        { value: "5", label: "robots sharing results over XBee" },
        { value: "5", label: "hash marks checked per run" },
      ],
      sections: [
        {
          heading: "Hardware",
          items: [
            "Parallax BOE Shield-Bot on an Arduino Mega with two continuous-rotation servos",
            "Three QTI infrared sensors for line following and hash-mark detection",
            "PING))) ultrasonic sensor to find the target object at each hash mark",
            "XBee radio for robot-to-robot messages, a Parallax serial LCD with speaker, and on-board and external RGB LEDs",
            "Board bring-up and lab validation of signal and power stability",
          ],
        },
        {
          heading: "Software",
          items: [
            "C++ firmware with an 8-state line follower built from the left, center and right QTI readings",
            "Hash-mark counting, with a different RGB color at each of the 5 marks",
            "Target detection within 4 inches, confirmed on the external LED: green and teal for a hit, red for a miss",
            "One-character radio protocol: sends the hash mark where the target was found and decodes every other robot's team and result",
            "End of run: shows all five results on the LCD, then plays a tone or flashes the LED based on a switch, timed from the team's result",
          ],
        },
        {
          heading: "How it works",
          items: [
            "Drive the line and stop at each of the 5 hash marks",
            "At each mark, ping for the target and flash the result",
            "Radio the target's location to the other robots and collect theirs",
            "Show every robot's result on the LCD and finish with a final signal",
          ],
        },
        {
          heading: "Testing",
          items: [
            "Tuned the QTI thresholds on the real mat (white reads about 20–90, black 200–600, cutoff at 150)",
            "Ran full practice runs on the track with the whole team",
            "90% task accuracy and 2nd place at the Duke Integrated Design Challenge",
          ],
        },
      ],
      tools: ["Arduino", "C++", "XBee", "Parallax BOE Shield"],
      tags: ["Embedded", "Robotics", "Wireless", "Hardware bring-up"],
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
