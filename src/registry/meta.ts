// Single source of truth for the component list.
// To add a component: create src/registry/ui/<slug>.tsx and
// src/registry/demos/<slug>.tsx, add an entry here and in ./demos.ts.

export type PropDoc = {
  name: string;
  type: string;
  default?: string;
  description: string;
};

export const categoryOrder = ["Buttons", "Cards", "Backgrounds", "Text", "Navigation", "Inputs", "Feedback", "Data", "Layout"] as const;
export type Category = (typeof categoryOrder)[number];

export type ComponentMeta = {
  slug: string;
  name: string;
  description: string;
  category: Category;
  dependencies: string[];
  props: PropDoc[];
  isNew?: boolean;
};

const entries: ComponentMeta[] = [
  {
    slug: "shimmer-button",
    name: "Shimmer Button",
    description: "A button with a streak of light that sweeps across it on a loop.",
    category: "Buttons",
    dependencies: ["motion"],
    props: [
      { name: "shimmerColor", type: "string", default: '"rgba(255,255,255,0.45)"', description: "Color of the light streak." },
      { name: "duration", type: "number", default: "2.2", description: "Seconds for one sweep." },
      { name: "...props", type: 'ComponentProps<"button">', description: "Any native button prop." },
    ],
  },
  {
    slug: "magnetic-button",
    name: "Magnetic Button",
    description: "A button that is pulled toward the cursor with a springy, parallax label.",
    category: "Buttons",
    dependencies: ["motion"],
    props: [
      { name: "strength", type: "number", default: "0.35", description: "How strongly the button follows the cursor (0–1)." },
      { name: "onClick", type: "() => void", description: "Click handler." },
      { name: "className", type: "string", description: "Extra classes for the button." },
    ],
  },
  {
    slug: "spotlight-card",
    name: "Spotlight Card",
    description: "A card with a soft radial spotlight that follows the pointer.",
    category: "Cards",
    dependencies: [],
    props: [
      { name: "spotlightColor", type: "string", default: '"rgba(251,146,60,0.18)"', description: "Color at the center of the spotlight." },
      { name: "size", type: "number", default: "360", description: "Spotlight diameter in pixels." },
      { name: "...props", type: 'ComponentProps<"div">', description: "Any native div prop." },
    ],
  },
  {
    slug: "blur-text",
    name: "Blur Text",
    description: "Text that reveals word by word, fading in from a blur as it scrolls into view.",
    category: "Text",
    dependencies: ["motion"],
    props: [
      { name: "text", type: "string", description: "The text to animate." },
      { name: "as", type: '"h1" | "h2" | "h3" | "p" | "span"', default: '"p"', description: "HTML tag to render." },
      { name: "delay", type: "number", default: "0", description: "Seconds before the first word appears." },
      { name: "stagger", type: "number", default: "0.08", description: "Seconds between each word." },
    ],
  },
  {
    slug: "animated-tabs",
    name: "Animated Tabs",
    description: "A tab bar with a pill that springs smoothly to the selected tab.",
    category: "Navigation",
    dependencies: ["motion"],
    props: [
      { name: "tabs", type: "{ id: string; label: string }[]", description: "The tabs to show." },
      { name: "defaultTab", type: "string", description: "Id of the tab selected at first. Defaults to the first tab." },
      { name: "onChange", type: "(id: string) => void", description: "Called when the selected tab changes." },
    ],
  },
  {
    slug: "number-ticker",
    name: "Number Ticker",
    description: "A number that counts up with a spring when it scrolls into view.",
    category: "Data",
    dependencies: ["motion"],
    props: [
      { name: "value", type: "number", description: "The number to count to." },
      { name: "startValue", type: "number", default: "0", description: "The number to count from." },
      { name: "decimals", type: "number", default: "0", description: "Digits after the decimal point." },
      { name: "delay", type: "number", default: "0", description: "Seconds to wait after entering the viewport." },
    ],
  },
  {
    slug: "marquee",
    name: "Marquee",
    description: "An endlessly scrolling row of content with faded edges that pauses on hover.",
    category: "Layout",
    dependencies: ["motion"],
    props: [
      { name: "children", type: "ReactNode", description: "Items to scroll." },
      { name: "duration", type: "number", default: "20", description: "Seconds for one full loop." },
      { name: "reverse", type: "boolean", default: "false", description: "Scroll left-to-right instead." },
      { name: "pauseOnHover", type: "boolean", default: "true", description: "Pause while the pointer is over it." },
    ],
  },
  {
    slug: "ripple-button",
    name: "Ripple Button",
    description: "A button that sends a ripple wave out from exactly where you press it.",
    category: "Buttons",
    dependencies: ["motion"],
    props: [
      { name: "rippleColor", type: "string", default: '"rgba(255,255,255,0.35)"', description: "Color of the ripple wave." },
      { name: "...props", type: 'ComponentProps<"button">', description: "Any native button prop." },
    ],
  },
  {
    slug: "tilt-card",
    name: "Tilt Card",
    description: "A card that tilts in 3D toward the pointer, with a soft glare that follows it.",
    category: "Cards",
    dependencies: ["motion"],
    props: [
      { name: "maxTilt", type: "number", default: "12", description: "Maximum tilt in degrees." },
      { name: "glare", type: "boolean", default: "true", description: "Show a light glare that follows the pointer." },
      { name: "className", type: "string", description: "Classes for the outer wrapper (e.g. width)." },
    ],
  },
  {
    slug: "border-beam-card",
    name: "Border Beam Card",
    description: "A card with a beam of light endlessly travelling around its border.",
    category: "Cards",
    dependencies: ["motion"],
    props: [
      { name: "colorFrom", type: "string", default: '"#fb923c"', description: "Leading color of the beam." },
      { name: "colorTo", type: "string", default: '"#e11d48"', description: "Trailing color of the beam." },
      { name: "duration", type: "number", default: "4", description: "Seconds for one lap around the card." },
    ],
  },
  {
    slug: "text-scramble",
    name: "Text Scramble",
    description: "Text that decodes from random characters, on mount or on hover.",
    category: "Text",
    dependencies: [],
    props: [
      { name: "text", type: "string", description: "The final text." },
      { name: "duration", type: "number", default: "0.9", description: "Seconds until every character is revealed." },
      { name: "trigger", type: '"mount" | "hover"', default: '"mount"', description: "Scramble once on mount, or every time the pointer enters." },
    ],
  },
  {
    slug: "typewriter",
    name: "Typewriter",
    description: "Types and deletes a list of words on a loop, with a blinking cursor.",
    category: "Text",
    dependencies: ["motion"],
    props: [
      { name: "words", type: "string[]", description: "Words or phrases to cycle through." },
      { name: "typingSpeed", type: "number", default: "70", description: "Milliseconds per typed character." },
      { name: "deletingSpeed", type: "number", default: "40", description: "Milliseconds per deleted character." },
      { name: "pause", type: "number", default: "1400", description: "Milliseconds to hold a finished word." },
    ],
  },
  {
    slug: "dock",
    name: "Dock",
    description: "A macOS-style dock whose icons magnify smoothly as the pointer passes over them.",
    category: "Navigation",
    dependencies: ["motion"],
    props: [
      { name: "items", type: "{ label: string; icon: ReactNode; onClick?: () => void }[]", description: "Dock icons." },
      { name: "size", type: "number", default: "44", description: "Icon size in pixels at rest." },
      { name: "magnification", type: "number", default: "72", description: "Icon size right under the pointer." },
      { name: "distance", type: "number", default: "140", description: "How far (px) from the pointer icons start to grow." },
    ],
  },
  {
    slug: "toggle-switch",
    name: "Toggle Switch",
    description: "An accessible on/off switch with a springy knob.",
    category: "Inputs",
    dependencies: ["motion"],
    props: [
      { name: "checked", type: "boolean", description: "Controlled value. Omit to let the switch manage itself." },
      { name: "defaultChecked", type: "boolean", default: "false", description: "Starting value when uncontrolled." },
      { name: "onChange", type: "(checked: boolean) => void", description: "Called when toggled." },
      { name: "label", type: "string", description: "Accessible name for screen readers." },
      { name: "disabled", type: "boolean", default: "false", description: "Disable the switch." },
    ],
  },
  {
    slug: "accordion",
    name: "Accordion",
    description: "Collapsible sections that open with a smooth height animation.",
    category: "Layout",
    dependencies: ["motion"],
    props: [
      { name: "items", type: "{ id: string; title: string; content: ReactNode }[]", description: "Sections to show." },
      { name: "allowMultiple", type: "boolean", default: "false", description: "Allow several sections open at once." },
      { name: "defaultOpen", type: "string[]", default: "[]", description: "Ids of sections open at first." },
    ],
  },
  {
    slug: "confetti-button",
    name: "Confetti Button",
    description: "A button that bursts into physics-driven confetti when clicked.",
    category: "Buttons",
    dependencies: ["motion"],
    props: [
      { name: "colors", type: "string[]", description: "Confetti colors." },
      { name: "count", type: "number", default: "90", description: "Pieces per burst." },
      { name: "onClick", type: "(event) => void", description: "Click handler, called after the burst starts." },
    ],
  },
  {
    slug: "swipe-cards",
    name: "Swipe Cards",
    description: "A draggable deck of cards: fling the top card left or right to send it to the back.",
    category: "Cards",
    dependencies: ["motion"],
    props: [
      { name: "cards", type: "{ id: string | number; content: ReactNode }[]", description: "Cards in the deck." },
      { name: "onSwipe", type: '(id, direction: "left" | "right") => void', description: "Called after a card is swiped away." },
      { name: "className", type: "string", default: '"h-80 w-64"', description: "Size of the deck." },
    ],
  },
  {
    slug: "expandable-cards",
    name: "Expandable Cards",
    description: "Cards that smoothly morph into a full dialog when clicked, using shared layout animation.",
    category: "Cards",
    dependencies: ["motion"],
    props: [
      { name: "items", type: "{ id; title; subtitle?; cover; content }[]", description: "Cards to show. cover is any CSS background." },
      { name: "className", type: "string", description: "Classes for the grid." },
    ],
  },
  {
    slug: "aurora-background",
    name: "Aurora Background",
    description: "Slowly drifting, blurred blobs of light that make a living gradient background.",
    category: "Backgrounds",
    dependencies: ["motion"],
    props: [
      { name: "colors", type: "string[]", description: "Colors of the light blobs." },
      { name: "speed", type: "number", default: "1", description: "Speed multiplier." },
      { name: "children", type: "ReactNode", description: "Content shown on top." },
    ],
  },
  {
    slug: "meteors",
    name: "Meteors",
    description: "Shooting stars streaking across any container.",
    category: "Backgrounds",
    dependencies: ["motion"],
    props: [
      { name: "count", type: "number", default: "18", description: "Number of meteors." },
      { name: "angle", type: "number", default: "35", description: "Degrees below the horizon they travel at." },
      { name: "className", type: "string", description: "Place inside a relative container." },
    ],
  },
  {
    slug: "dot-grid",
    name: "Interactive Dot Grid",
    description: "A canvas grid of dots that glow and push away from the cursor.",
    category: "Backgrounds",
    dependencies: [],
    props: [
      { name: "gap", type: "number", default: "22", description: "Space between dots (px)." },
      { name: "dotSize", type: "number", default: "1.4", description: "Dot radius (px)." },
      { name: "color", type: "string", default: '"rgba(255,255,255,0.14)"', description: "Resting dot color." },
      { name: "activeColor", type: "string", default: '"#fb923c"', description: "Color near the cursor." },
      { name: "radius", type: "number", default: "130", description: "Reach of the cursor effect (px)." },
    ],
  },
  {
    slug: "glitch-text",
    name: "Glitch Text",
    description: "Cyberpunk-style text with RGB-split slices that glitch on a loop or on hover.",
    category: "Text",
    dependencies: ["motion"],
    props: [
      { name: "text", type: "string", description: "The text to glitch." },
      { name: "intensity", type: "number", default: "6", description: "Max offset of the color layers (px)." },
      { name: "hoverOnly", type: "boolean", default: "false", description: "Only glitch while hovered." },
    ],
  },
  {
    slug: "carousel-3d",
    name: "3D Carousel",
    description: "A ring of cards spinning in 3D space. Hover to pause, drag to spin.",
    category: "Layout",
    dependencies: ["motion"],
    props: [
      { name: "items", type: "ReactNode[]", description: "Cards around the ring." },
      { name: "radius", type: "number", default: "230", description: "Ring radius (px)." },
      { name: "itemWidth", type: "number", default: "130", description: "Card width (px)." },
      { name: "itemHeight", type: "number", default: "180", description: "Card height (px)." },
      { name: "duration", type: "number", default: "24", description: "Seconds per full turn." },
    ],
  },
  {
    slug: "roll-button",
    name: "Roll Button",
    description: "On hover, each letter rolls up to reveal a colored copy, one after another.",
    category: "Buttons",
    dependencies: [],
    props: [
      { name: "text", type: "string", description: "Button label." },
      { name: "...props", type: 'ComponentProps<"button">', description: "Any native button prop." },
    ],
  },
  {
    slug: "particles",
    name: "Particles",
    description: "A drifting constellation of particles that link up with each other and with your cursor.",
    category: "Backgrounds",
    dependencies: [],
    props: [
      { name: "count", type: "number", default: "70", description: "Number of particles." },
      { name: "color", type: "string", default: '"#fdba74"', description: "Particle and line color." },
      { name: "linkDistance", type: "number", default: "110", description: "Max distance (px) to connect two particles." },
      { name: "speed", type: "number", default: "1", description: "Movement speed multiplier." },
      { name: "interactive", type: "boolean", default: "true", description: "Connect particles to the cursor." },
    ],
  },
  {
    slug: "shiny-text",
    name: "Shiny Text",
    description: "A beam of light sweeps across the text on a loop. Great for badges and announcements.",
    category: "Text",
    dependencies: ["motion"],
    props: [
      { name: "text", type: "string", description: "The text." },
      { name: "baseColor", type: "string", default: '"#71717a"', description: "Resting text color." },
      { name: "shineColor", type: "string", default: '"#ffffff"', description: "Color of the sweep." },
      { name: "duration", type: "number", default: "2.5", description: "Seconds per sweep." },
    ],
  },
  {
    slug: "flip-words",
    name: "Flip Words",
    description: "Cycles through words, flipping each one in letter by letter in 3D.",
    category: "Text",
    dependencies: ["motion"],
    props: [
      { name: "words", type: "string[]", description: "Words to cycle through." },
      { name: "interval", type: "number", default: "2600", description: "Milliseconds each word stays." },
    ],
  },
  {
    slug: "radial-menu",
    name: "Radial Menu",
    description: "A floating action button that springs its actions out in an arc.",
    category: "Navigation",
    dependencies: ["motion"],
    props: [
      { name: "items", type: "{ label: string; icon: ReactNode; onClick?: () => void }[]", description: "Menu actions." },
      { name: "radius", type: "number", default: "100", description: "Distance of items from the button (px)." },
      { name: "startAngle", type: "number", default: "-180", description: "Angle of the first item (0 = right, -90 = up)." },
      { name: "spread", type: "number", default: "180", description: "Arc the items cover, in degrees." },
    ],
  },
  {
    slug: "otp-input",
    name: "OTP Input",
    description: "A one-time-code input with popping digits, a blinking caret, paste and SMS autofill support.",
    category: "Inputs",
    dependencies: ["motion"],
    props: [
      { name: "length", type: "number", default: "6", description: "Number of digits." },
      { name: "onComplete", type: "(code: string) => void", description: "Called when every digit is filled." },
    ],
  },
  {
    slug: "animated-checkbox",
    name: "Animated Checkbox",
    description: "A checkbox whose checkmark draws itself, with an optional animated strike-through.",
    category: "Inputs",
    dependencies: ["motion"],
    props: [
      { name: "label", type: "ReactNode", description: "Text next to the box." },
      { name: "checked", type: "boolean", description: "Controlled value. Omit to let it manage itself." },
      { name: "defaultChecked", type: "boolean", default: "false", description: "Starting value when uncontrolled." },
      { name: "onChange", type: "(checked: boolean) => void", description: "Called when toggled." },
      { name: "strike", type: "boolean", default: "false", description: "Strike through the label when checked." },
    ],
  },
  {
    slug: "animated-tooltip",
    name: "Animated Tooltip",
    description: "An avatar stack whose tooltips spring up and sway with the cursor.",
    category: "Data",
    dependencies: ["motion"],
    props: [
      { name: "people", type: "{ id; name; role?; avatar?: ReactNode; color? }[]", description: "People to show. Without avatar, colored initials are used." },
      { name: "className", type: "string", description: "Leave room above (e.g. pt-16) for the tooltip." },
    ],
  },
  {
    slug: "animated-list",
    name: "Animated List",
    description: "A live feed that pops new items in on top and pushes older ones down. Perfect for notifications.",
    category: "Data",
    dependencies: ["motion"],
    props: [
      { name: "items", type: "ReactNode[]", description: "Items to reveal, newest on top. Loops." },
      { name: "interval", type: "number", default: "2000", description: "Milliseconds between new items." },
      { name: "maxVisible", type: "number", default: "4", description: "Most items shown at once." },
    ],
  },
  {
    slug: "toast",
    name: "Toast",
    description: "A complete toast system: stacked notifications that fan out on hover, swipe to dismiss, with types, actions and promise support.",
    category: "Feedback",
    dependencies: ["motion"],
    props: [
      { name: "toast(title, options?)", type: "function", description: "Show a toast. Also toast.success / error / warning / info / loading." },
      { name: "toast.promise(promise, msgs)", type: "function", description: "Loading toast that turns into success or error." },
      { name: "toast.dismiss(id?)", type: "function", description: "Dismiss one toast, or all of them." },
      { name: "options.description", type: "ReactNode", description: "Secondary text." },
      { name: "options.action", type: "{ label: string; onClick: () => void }", description: "Adds an action button." },
      { name: "options.duration", type: "number", default: "4000", description: "Milliseconds before auto-dismiss (Infinity = stay)." },
      { name: "<Toaster position>", type: '"top-left" | "top-center" | "top-right" | "bottom-…"', default: '"bottom-right"', description: "Where toasts appear." },
      { name: "<Toaster visibleToasts>", type: "number", default: "3", description: "Toasts visible in the collapsed stack." },
    ],
  },
  {
    slug: "island-toast",
    name: "Island Toast",
    description: "A black pill that morphs open to show a message, then shrinks back to rest.",
    category: "Feedback",
    dependencies: ["motion"],
    props: [
      { name: "message", type: "{ title; description?; icon? } | null", description: "Message to show; null shows the idle pill." },
      { name: "onDismiss", type: "() => void", description: "Called when the message should close. Set message to null here." },
      { name: "duration", type: "number", default: "3000", description: "Milliseconds the message stays open." },
    ],
  },
  {
    slug: "undo-toast",
    name: "Undo Toast",
    description: "A toast with an Undo button and a countdown ring, for safe destructive actions.",
    category: "Feedback",
    dependencies: ["motion"],
    props: [
      { name: "open", type: "boolean", description: "Show the toast. The countdown restarts each time it opens." },
      { name: "message", type: "ReactNode", description: "Text, e.g. \"File moved to trash\"." },
      { name: "onUndo", type: "() => void", description: "Called when Undo is clicked." },
      { name: "onExpire", type: "() => void", description: "Called when time runs out. Do the real action here." },
      { name: "duration", type: "number", default: "5000", description: "Milliseconds before expiring." },
    ],
  },
  {
    slug: "theme-toggle",
    name: "Theme Toggle",
    description: "A light/dark switch that reveals the new theme as a circle growing out of the button.",
    category: "Buttons",
    dependencies: [],
    props: [
      { name: "className", type: "string", description: "Extra classes for the button." },
    ],
  },
  {
    slug: "grid-pattern",
    name: "Grid Pattern",
    description: "A faded grid background whose squares softly light up at random.",
    category: "Backgrounds",
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "cellSize", type: "number", default: "40", description: "Grid cell size (px)." },
      { name: "count", type: "number", default: "14", description: "Squares lit at once." },
      { name: "interval", type: "number", default: "700", description: "Milliseconds between new squares." },
      { name: "children", type: "ReactNode", description: "Content on top." },
    ],
  },
  {
    slug: "ripple-rings",
    name: "Ripple Rings",
    description: "Sonar-style rings pulsing out from the center. Great behind a status or call to action.",
    category: "Backgrounds",
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "rings", type: "number", default: "5", description: "Rings in flight at once." },
      { name: "duration", type: "number", default: "4", description: "Seconds for one ring to expand." },
      { name: "children", type: "ReactNode", description: "Content in the center." },
    ],
  },
  {
    slug: "morphing-text",
    name: "Morphing Text",
    description: "Words that melt into each other with a liquid, gooey morph.",
    category: "Text",
    dependencies: [],
    isNew: true,
    props: [
      { name: "words", type: "string[]", description: "Words to morph between (2 or more)." },
      { name: "morphTime", type: "number", default: "1", description: "Seconds per morph." },
      { name: "holdTime", type: "number", default: "1.6", description: "Seconds each word holds." },
      { name: "className", type: "string", description: "Set font size and color here." },
    ],
  },
  {
    slug: "highlighter",
    name: "Highlighter",
    description: "Marks text with a marker, underline or hand-drawn circle that draws itself as it scrolls into view.",
    category: "Text",
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "variant", type: '"marker" | "underline" | "circle"', default: '"marker"', description: "Style of the mark." },
      { name: "delay", type: "number", default: "0.2", description: "Seconds after entering the viewport." },
      { name: "colorClassName", type: "string", description: 'Mark color, e.g. "bg-sky-300/60" or "stroke-sky-500" (circle).' },
    ],
  },
  {
    slug: "animated-menu",
    name: "Animated Menu",
    description: "A hamburger that morphs into an ✕ and opens a dropdown with staggered links.",
    category: "Navigation",
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "items", type: "{ label: string; href?: string; onClick?: () => void }[]", description: "Menu links." },
      { name: "align", type: '"left" | "right"', default: '"right"', description: "Which side the panel lines up with." },
    ],
  },
  {
    slug: "elastic-slider",
    name: "Elastic Slider",
    description: "A slider that stretches like rubber when dragged past its ends and springs back.",
    category: "Inputs",
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "min / max / step", type: "number", default: "0 / 100 / 1", description: "Range and step." },
      { name: "value", type: "number", description: "Controlled value. Omit to let it manage itself." },
      { name: "defaultValue", type: "number", default: "50", description: "Starting value when uncontrolled." },
      { name: "onChange", type: "(value: number) => void", description: "Called as the value changes." },
      { name: "leftIcon / rightIcon", type: "ReactNode", description: "Icons that get pulled with the stretch." },
    ],
  },
  {
    slug: "loaders",
    name: "Loaders",
    description: "Five loading animations: dots, spinner, bars, pulse and orbit. Colored by text color.",
    category: "Feedback",
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "variant", type: '"dots" | "spinner" | "bars" | "pulse" | "orbit"', default: '"dots"', description: "Which animation." },
      { name: "className", type: "string", description: 'Color and size, e.g. "text-orange-500".' },
      { name: "label", type: "string", default: '"Loading"', description: "Accessible label." },
    ],
  },
  {
    slug: "slot-counter",
    name: "Slot Counter",
    description: "A number whose digits roll into place like a slot machine.",
    category: "Data",
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "value", type: "number", description: "The number to show. Digits roll when it changes." },
      { name: "locale", type: "string", default: '"en-US"', description: "Formatting locale for separators." },
    ],
  },
  {
    slug: "orbiting-circles",
    name: "Orbiting Circles",
    description: "Icons orbiting a center point on concentric paths, each staying upright.",
    category: "Layout",
    dependencies: ["motion"],
    isNew: true,
    props: [
      { name: "orbits", type: "{ radius; items: ReactNode[]; duration?; reverse? }[]", description: "One entry per ring." },
      { name: "center", type: "ReactNode", description: "Content in the middle." },
      { name: "showPaths", type: "boolean", default: "true", description: "Draw the dashed orbit paths." },
    ],
  },
];

// Sorted by category so the grid, sidebar and prev/next links follow the same order.
export const components = entries
  .map((entry, index) => ({ entry, index }))
  .sort(
    (a, b) =>
      categoryOrder.indexOf(a.entry.category) - categoryOrder.indexOf(b.entry.category) ||
      a.index - b.index,
  )
  .map(({ entry }) => entry);

export const categories = categoryOrder.filter((cat) => components.some((c) => c.category === cat));

export function getComponent(slug: string) {
  return components.find((c) => c.slug === slug);
}
