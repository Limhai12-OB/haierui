import type { ComponentType } from "react";
import AnimatedMenuDemo from "./demos/animated-menu";
import ElasticSliderDemo from "./demos/elastic-slider";
import GridPatternDemo from "./demos/grid-pattern";
import HighlighterDemo from "./demos/highlighter";
import LoadersDemo from "./demos/loaders";
import MorphingTextDemo from "./demos/morphing-text";
import OrbitingCirclesDemo from "./demos/orbiting-circles";
import RippleRingsDemo from "./demos/ripple-rings";
import SlotCounterDemo from "./demos/slot-counter";
import ThemeToggleDemo from "./demos/theme-toggle";
import IslandToastDemo from "./demos/island-toast";
import ToastDemo from "./demos/toast";
import UndoToastDemo from "./demos/undo-toast";
import AnimatedCheckboxDemo from "./demos/animated-checkbox";
import AnimatedListDemo from "./demos/animated-list";
import AnimatedTooltipDemo from "./demos/animated-tooltip";
import FlipWordsDemo from "./demos/flip-words";
import OtpInputDemo from "./demos/otp-input";
import ParticlesDemo from "./demos/particles";
import RadialMenuDemo from "./demos/radial-menu";
import RollButtonDemo from "./demos/roll-button";
import ShinyTextDemo from "./demos/shiny-text";
import AuroraBackgroundDemo from "./demos/aurora-background";
import Carousel3DDemo from "./demos/carousel-3d";
import ConfettiButtonDemo from "./demos/confetti-button";
import DotGridDemo from "./demos/dot-grid";
import ExpandableCardsDemo from "./demos/expandable-cards";
import GlitchTextDemo from "./demos/glitch-text";
import MeteorsDemo from "./demos/meteors";
import SwipeCardsDemo from "./demos/swipe-cards";
import AccordionDemo from "./demos/accordion";
import BorderBeamCardDemo from "./demos/border-beam-card";
import DockDemo from "./demos/dock";
import RippleButtonDemo from "./demos/ripple-button";
import TextScrambleDemo from "./demos/text-scramble";
import TiltCardDemo from "./demos/tilt-card";
import ToggleSwitchDemo from "./demos/toggle-switch";
import TypewriterDemo from "./demos/typewriter";
import AnimatedTabsDemo from "./demos/animated-tabs";
import BlurTextDemo from "./demos/blur-text";
import MagneticButtonDemo from "./demos/magnetic-button";
import MarqueeDemo from "./demos/marquee";
import NumberTickerDemo from "./demos/number-ticker";
import ShimmerButtonDemo from "./demos/shimmer-button";
import SpotlightCardDemo from "./demos/spotlight-card";

export const demos: Record<string, ComponentType> = {
  "shimmer-button": ShimmerButtonDemo,
  "magnetic-button": MagneticButtonDemo,
  "spotlight-card": SpotlightCardDemo,
  "blur-text": BlurTextDemo,
  "animated-tabs": AnimatedTabsDemo,
  "number-ticker": NumberTickerDemo,
  marquee: MarqueeDemo,
  "accordion": AccordionDemo,
  "border-beam-card": BorderBeamCardDemo,
  "dock": DockDemo,
  "ripple-button": RippleButtonDemo,
  "text-scramble": TextScrambleDemo,
  "tilt-card": TiltCardDemo,
  "toggle-switch": ToggleSwitchDemo,
  "typewriter": TypewriterDemo,
  "aurora-background": AuroraBackgroundDemo,
  "carousel-3d": Carousel3DDemo,
  "confetti-button": ConfettiButtonDemo,
  "dot-grid": DotGridDemo,
  "expandable-cards": ExpandableCardsDemo,
  "glitch-text": GlitchTextDemo,
  "meteors": MeteorsDemo,
  "swipe-cards": SwipeCardsDemo,
  "animated-checkbox": AnimatedCheckboxDemo,
  "animated-list": AnimatedListDemo,
  "animated-tooltip": AnimatedTooltipDemo,
  "flip-words": FlipWordsDemo,
  "otp-input": OtpInputDemo,
  "particles": ParticlesDemo,
  "radial-menu": RadialMenuDemo,
  "roll-button": RollButtonDemo,
  "shiny-text": ShinyTextDemo,
  "island-toast": IslandToastDemo,
  "toast": ToastDemo,
  "undo-toast": UndoToastDemo,
  "theme-toggle": ThemeToggleDemo,
  "animated-menu": AnimatedMenuDemo,
  "elastic-slider": ElasticSliderDemo,
  "grid-pattern": GridPatternDemo,
  "highlighter": HighlighterDemo,
  "loaders": LoadersDemo,
  "morphing-text": MorphingTextDemo,
  "orbiting-circles": OrbitingCirclesDemo,
  "ripple-rings": RippleRingsDemo,
  "slot-counter": SlotCounterDemo,
};
