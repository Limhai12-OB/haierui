import type { ComponentType } from "react";
import PushButtonDemo from "./demos/push-button";
import MorphButtonDemo from "./demos/morph-button";
import TestimonialCardDemo from "./demos/testimonial-card";
import MusicCardDemo from "./demos/music-card";
import RetroGridDemo from "./demos/retro-grid";
import HexagonGridDemo from "./demos/hexagon-grid";
import MaskTextDemo from "./demos/mask-text";
import FillTextDemo from "./demos/fill-text";
import FloatingNavbarDemo from "./demos/floating-navbar";
import TableOfContentsDemo from "./demos/table-of-contents";
import SearchInputDemo from "./demos/search-input";
import SelectDemo from "./demos/select";
import TypingIndicatorDemo from "./demos/typing-indicator";
import ResultIconDemo from "./demos/result-icon";
import FunnelChartDemo from "./demos/funnel-chart";
import SortableTableDemo from "./demos/sortable-table";
import StickyScrollDemo from "./demos/sticky-scroll";
import ScrollStackDemo from "./demos/scroll-stack";
import GradientBorderButtonDemo from "./demos/gradient-border-button";
import StatusButtonDemo from "./demos/status-button";
import StackedCardsDemo from "./demos/stacked-cards";
import ProfileCardDemo from "./demos/profile-card";
import LightBeamsDemo from "./demos/light-beams";
import FloatingBubblesDemo from "./demos/floating-bubbles";
import GradientTextDemo from "./demos/gradient-text";
import ScrollRevealTextDemo from "./demos/scroll-reveal-text";
import HoverNavDemo from "./demos/hover-nav";
import ScrollProgressDemo from "./demos/scroll-progress";
import RangeSliderDemo from "./demos/range-slider";
import ColorSwatchesDemo from "./demos/color-swatches";
import SkeletonDemo from "./demos/skeleton";
import StatusIndicatorDemo from "./demos/status-indicator";
import SparklineDemo from "./demos/sparkline";
import TimelineDemo from "./demos/timeline";
import BentoGridDemo from "./demos/bento-grid";
import MasonryGridDemo from "./demos/masonry-grid";
import SlideButtonDemo from "./demos/slide-button";
import ProductCardDemo from "./demos/product-card";
import FlickeringGridDemo from "./demos/flickering-grid";
import SplitFlapDemo from "./demos/split-flap";
import BreadcrumbsDemo from "./demos/breadcrumbs";
import NumberInputDemo from "./demos/number-input";
import DialogDemo from "./demos/dialog";
import RadarChartDemo from "./demos/radar-chart";
import ResizablePanelsDemo from "./demos/resizable-panels";
import CopyButtonDemo from "./demos/copy-button";
import PricingCardDemo from "./demos/pricing-card";
import DigitalRainDemo from "./demos/digital-rain";
import ProximityTextDemo from "./demos/proximity-text";
import BottomNavigationDemo from "./demos/bottom-navigation";
import FileDropzoneDemo from "./demos/file-dropzone";
import NotificationBellDemo from "./demos/notification-bell";
import GaugeDemo from "./demos/gauge";
import DrawerDemo from "./demos/drawer";
import FolderCardDemo from "./demos/folder-card";
import MorphingDropdownDemo from "./demos/morphing-dropdown";
import PaginationDemo from "./demos/pagination";
import TagInputDemo from "./demos/tag-input";
import PasswordInputDemo from "./demos/password-input";
import AlertDemo from "./demos/alert";
import UploadProgressDemo from "./demos/upload-progress";
import DonutChartDemo from "./demos/donut-chart";
import ContributionGraphDemo from "./demos/contribution-graph";
import ExpandingGalleryDemo from "./demos/expanding-gallery";
import ReorderListDemo from "./demos/reorder-list";
import HoldButtonDemo from "./demos/hold-button";
import LikeButtonDemo from "./demos/like-button";
import FlipCardDemo from "./demos/flip-card";
import RevealCardDemo from "./demos/reveal-card";
import StarfieldDemo from "./demos/starfield";
import WavyLinesDemo from "./demos/wavy-lines";
import WavyTextDemo from "./demos/wavy-text";
import CircularTextDemo from "./demos/circular-text";
import CollapsibleSidebarDemo from "./demos/collapsible-sidebar";
import CommandPaletteDemo from "./demos/command-palette";
import FloatingInputDemo from "./demos/floating-input";
import StarRatingDemo from "./demos/star-rating";
import StepperDemo from "./demos/stepper";
import CircularProgressDemo from "./demos/circular-progress";
import BarChartDemo from "./demos/bar-chart";
import LineChartDemo from "./demos/line-chart";
import ComparisonSliderDemo from "./demos/comparison-slider";
import ShuffleGridDemo from "./demos/shuffle-grid";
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
  "hold-button": HoldButtonDemo,
  "like-button": LikeButtonDemo,
  "flip-card": FlipCardDemo,
  "reveal-card": RevealCardDemo,
  "starfield": StarfieldDemo,
  "wavy-lines": WavyLinesDemo,
  "wavy-text": WavyTextDemo,
  "circular-text": CircularTextDemo,
  "collapsible-sidebar": CollapsibleSidebarDemo,
  "command-palette": CommandPaletteDemo,
  "floating-input": FloatingInputDemo,
  "star-rating": StarRatingDemo,
  "stepper": StepperDemo,
  "circular-progress": CircularProgressDemo,
  "bar-chart": BarChartDemo,
  "line-chart": LineChartDemo,
  "comparison-slider": ComparisonSliderDemo,
  "shuffle-grid": ShuffleGridDemo,
  "folder-card": FolderCardDemo,
  "morphing-dropdown": MorphingDropdownDemo,
  "pagination": PaginationDemo,
  "tag-input": TagInputDemo,
  "password-input": PasswordInputDemo,
  "alert": AlertDemo,
  "upload-progress": UploadProgressDemo,
  "donut-chart": DonutChartDemo,
  "contribution-graph": ContributionGraphDemo,
  "expanding-gallery": ExpandingGalleryDemo,
  "reorder-list": ReorderListDemo,
  "copy-button": CopyButtonDemo,
  "pricing-card": PricingCardDemo,
  "digital-rain": DigitalRainDemo,
  "proximity-text": ProximityTextDemo,
  "bottom-navigation": BottomNavigationDemo,
  "file-dropzone": FileDropzoneDemo,
  "notification-bell": NotificationBellDemo,
  "gauge": GaugeDemo,
  "drawer": DrawerDemo,
  "slide-button": SlideButtonDemo,
  "product-card": ProductCardDemo,
  "flickering-grid": FlickeringGridDemo,
  "split-flap": SplitFlapDemo,
  "breadcrumbs": BreadcrumbsDemo,
  "number-input": NumberInputDemo,
  "dialog": DialogDemo,
  "radar-chart": RadarChartDemo,
  "resizable-panels": ResizablePanelsDemo,
  "gradient-border-button": GradientBorderButtonDemo,
  "status-button": StatusButtonDemo,
  "stacked-cards": StackedCardsDemo,
  "profile-card": ProfileCardDemo,
  "light-beams": LightBeamsDemo,
  "floating-bubbles": FloatingBubblesDemo,
  "gradient-text": GradientTextDemo,
  "scroll-reveal-text": ScrollRevealTextDemo,
  "hover-nav": HoverNavDemo,
  "scroll-progress": ScrollProgressDemo,
  "range-slider": RangeSliderDemo,
  "color-swatches": ColorSwatchesDemo,
  "skeleton": SkeletonDemo,
  "status-indicator": StatusIndicatorDemo,
  "sparkline": SparklineDemo,
  "timeline": TimelineDemo,
  "bento-grid": BentoGridDemo,
  "masonry-grid": MasonryGridDemo,
  "push-button": PushButtonDemo,
  "morph-button": MorphButtonDemo,
  "testimonial-card": TestimonialCardDemo,
  "music-card": MusicCardDemo,
  "retro-grid": RetroGridDemo,
  "hexagon-grid": HexagonGridDemo,
  "mask-text": MaskTextDemo,
  "fill-text": FillTextDemo,
  "floating-navbar": FloatingNavbarDemo,
  "table-of-contents": TableOfContentsDemo,
  "search-input": SearchInputDemo,
  "select": SelectDemo,
  "typing-indicator": TypingIndicatorDemo,
  "result-icon": ResultIconDemo,
  "funnel-chart": FunnelChartDemo,
  "sortable-table": SortableTableDemo,
  "sticky-scroll": StickyScrollDemo,
  "scroll-stack": ScrollStackDemo,
};
