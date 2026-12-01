import {
  Bath,
  Camera,
  Car,
  ChefHat,
  Clapperboard,
  Coffee,
  Crown,
  CupSoda,
  Film,
  Flower2,
  Footprints,
  Gamepad2,
  Gift,
  HandHeart,
  Headphones,
  Heart,
  HeartHandshake,
  Hourglass,
  ListChecks,
  Moon,
  Music,
  Music2,
  PartyPopper,
  Smile,
  Sparkles,
  Sun,
  TreePine,
  Wand2,
  Wine,
} from "lucide-react";
import type { AdventDay } from "@/data/days";

interface DayIconProps {
  icon: AdventDay["icon"];
  className?: string;
}

export function DayIcon({ icon, className = "size-6" }: DayIconProps) {
  switch (icon) {
    case "heart":
      return <Heart className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "coffee":
      return <Coffee className={className} />;
    case "film":
      return <Film className={className} />;
    case "music":
      return <Music className={className} />;
    case "car":
      return <Car className={className} />;
    case "hand-heart":
      return <HandHeart className={className} />;
    case "camera":
      return <Camera className={className} />;
    case "utensils":
      return <Coffee className={className} />;
    case "crown":
      return <Crown className={className} />;
    case "gamepad":
      return <Gamepad2 className={className} />;
    case "chef-hat":
      return <ChefHat className={className} />;
    case "wand":
      return <Wand2 className={className} />;
    case "headphones":
      return <Headphones className={className} />;
    case "cup-soda":
      return <CupSoda className={className} />;
    case "music-2":
      return <Music2 className={className} />;
    case "list-heart":
      return <ListChecks className={className} />;
    case "shield-heart":
      return <HeartHandshake className={className} />;
    case "gift":
      return <Gift className={className} />;
    case "bath":
      return <Bath className={className} />;
    case "sun":
      return <Sun className={className} />;
    case "clapperboard":
      return <Clapperboard className={className} />;
    case "wine":
      return <Wine className={className} />;
    case "tree-pine":
      return <TreePine className={className} />;
    case "moon":
      return <Moon className={className} />;
    case "hourglass":
      return <Hourglass className={className} />;
    case "smile":
      return <Smile className={className} />;
    case "footprints":
      return <Footprints className={className} />;
    case "flower":
      return <Flower2 className={className} />;
    case "party-popper":
      return <PartyPopper className={className} />;
    default:
      return <Gift className={className} />;
  }
}
