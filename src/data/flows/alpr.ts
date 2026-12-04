import type { FlowDiagramProps } from "../../components/FlowDiagram";

// Two-phase experiment design (plus the adaptation loop). Phase 2 measures the drop; phase 3 the recovery.
const types = ["Private", "Public", "Motorcycle", "Diplomatic"];

export const alprExperiment: FlowDiagramProps = {
  id: "alpr-experiment",
  width: 720,
  height: 456,
  minWidth: 600,
  className: "wide",
  title: "ALPR experiment design",
  label:
    "A CNN recognizer is trained on Chinese CCPD plates, then Colombian test images go through a third-party plate detector, the recognizer and a DIVIPOLA check to give a baseline accuracy per plate type; synthetic Colombian plates are then fed back into training and the test is re-run to measure how much accuracy adaptation recovers.",
  caption: "The experiment. Phase 2 measures the drop; Phase 3 measures the recovery.",
  bands: [
    { y: 0, h: 96, label: "Phase 1 · Train (source)" },
    { y: 106, h: 226, label: "Phase 2 · Test (target)", tech: "Baseline: no adaptation" },
    { y: 342, h: 110, label: "Phase 3 · Adapt", tech: "How much does adaptation recover?" },
    { x: 20, y: 212, w: 672, h: 104, label: "Accuracy per plate type" },
  ],
  nodes: [
    { id: "ccpd", x: 60, y: 30, w: 200, h: 48, title: "CCPD", sub: "Chinese plates", tone: "muted" },
    { id: "train", x: 345, y: 30, w: 220, h: 48, title: "Train CNN recognizer", sub: "written from scratch", tone: "accent" },
    { id: "img", x: 20, y: 136, w: 150, h: 52, title: "Test images", sub: "Colombian plates", tone: "muted" },
    { id: "det", x: 196, y: 136, w: 158, h: 52, title: "Plate detector", sub: "third-party, V0" },
    { id: "rec", x: 380, y: 136, w: 150, h: 52, title: "CNN recognizer", sub: "from phase 1" },
    { id: "div", x: 556, y: 136, w: 136, h: 52, title: "DIVIPOLA check", sub: "municipality text" },
    ...types.map((t, i) => ({ id: `acc${i}`, x: 34 + i * 164, y: 240, w: 150, h: 56, title: t, sub: "baseline" })),
    { id: "synth", x: 456, y: 372, w: 236, h: 52, title: "Synthetic Colombian plates", sub: "first adaptation method" },
    { id: "after", x: 20, y: 372, w: 380, h: 52, title: "Accuracy per plate type, after adaptation", sub: "re-run phase 2 with the adapted model", tone: "accent" },
  ],
  edges: [
    { id: "ccpd-train", from: "ccpd", to: "train", points: [[260, 54], [345, 54]] },
    { id: "train-rec", from: "train", to: "rec", points: [[455, 78], [455, 136]], dashed: true, label: "trained model", labelAt: [463, 112], labelAnchor: "start" },
    { id: "img-det", from: "img", to: "det", points: [[170, 162], [196, 162]] },
    { id: "det-rec", from: "det", to: "rec", points: [[354, 162], [380, 162]] },
    { id: "rec-div", from: "rec", to: "div", points: [[530, 162], [556, 162]] },
    { id: "div-acc", from: "div", points: [[624, 188], [624, 212]] },
    { id: "synth-train", from: "synth", to: "train", points: [[692, 398], [708, 398], [708, 54], [565, 54]], accent: true, label: "adaptation", labelAt: [636, 46] },
    { id: "acc-after", to: "after", points: [[210, 316], [210, 372]], dashed: true, label: "re-run", labelAt: [218, 348], labelAnchor: "start" },
  ],
};
