"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { BsUniversalAccessCircle } from "react-icons/bs";
import {
  HiOutlineAdjustmentsHorizontal,
  HiOutlineArrowPath,
  HiOutlineDocumentText,
  HiOutlineEye,
  HiOutlineMagnifyingGlassMinus,
  HiOutlineMagnifyingGlassPlus,
  HiOutlineUnderline,
} from "react-icons/hi2";

import { Button } from "@/components/ui";

type ActionItemProps = {
  label: string;
  icon: ComponentType<{ className?: string }>;
  onClick: () => void;
  selected?: boolean;
};
type ButtonItem = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  onClick: () => void;
  selected?: boolean;
};

export const createAccessibilityButtons = (
  increaseFont: () => void,
  decreaseFont: () => void,
  reset: () => void,
  grayscale: boolean,
  setGrayscale: (v: boolean) => void,
  highContrast: boolean,
  setHighContrast: (v: boolean) => void,
  invert: boolean,
  setInvert: (v: boolean) => void,
  underlineLinks: boolean,
  setUnderlineLinks: (v: boolean) => void,
  readableFont: boolean,
  setReadableFont: (v: boolean) => void,
): ButtonItem[] => [
  { id: "zoomIn", icon: HiOutlineMagnifyingGlassPlus, onClick: increaseFont },
  { id: "zoomOut", icon: HiOutlineMagnifyingGlassMinus, onClick: decreaseFont },
  {
    id: "grayscale",
    icon: HiOutlineAdjustmentsHorizontal,
    onClick: () => setGrayscale(!grayscale),
    selected: grayscale,
  },
  {
    id: "contrast",
    icon: HiOutlineAdjustmentsHorizontal,
    onClick: () => setHighContrast(!highContrast),
    selected: highContrast,
  },
  {
    id: "invert",
    icon: HiOutlineEye,
    onClick: () => setInvert(!invert),
    selected: invert,
  },
  {
    id: "underline",
    icon: HiOutlineUnderline,
    onClick: () => setUnderlineLinks(!underlineLinks),
    selected: underlineLinks,
  },
  {
    id: "readableFont",
    icon: HiOutlineDocumentText,
    onClick: () => setReadableFont(!readableFont),
    selected: readableFont,
  },
  { id: "reset", icon: HiOutlineArrowPath, onClick: reset },
];

const ActionItem = ({
  label,
  icon: Icon,
  onClick,
  selected,
}: ActionItemProps) => {
  return (
    <Button
      variant="select"
      selected={selected}
      aria-pressed={Boolean(selected)}
      onClick={onClick}
      className="my-2 flex w-full items-center justify-between text-sm"
    >
      <span>{label}</span>
      <Icon className="h-4 w-4 shrink-0" />
    </Button>
  );
};

export default function AccessibilityBar() {
  const t = useTranslations("accessibility");
  const panelRef = useRef<HTMLDivElement | null>(null);

  const [open, setOpen] = useState(false);
  const [fontSize, setFontSize] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const [invert, setInvert] = useState(false);
  const [grayscale, setGrayscale] = useState(false);
  const [underlineLinks, setUnderlineLinks] = useState(false);
  const [readableFont, setReadableFont] = useState(false);

  useEffect(() => {
    const sizes = Array.from(
      { length: 6 },
      (_, i) => `font-size-${90 + i * 5}`,
    );
    const html = document.documentElement;

    html.classList.remove(...sizes);
    html.classList.add(`font-size-${fontSize}`);

    html.classList.toggle("grayscale", grayscale);
    html.classList.toggle("high-contrast", highContrast);
    html.classList.toggle("invert", invert);
    html.classList.toggle("underline-links", underlineLinks);
    html.classList.toggle("readable-font", readableFont);
  }, [fontSize, grayscale, highContrast, invert, underlineLinks, readableFont]);

  useEffect(() => {
    if (!open) return;

    const onClickAway = (e: MouseEvent) => {
      if (!panelRef.current?.contains(e.target as Node)) setOpen(false);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClickAway);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickAway);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const buttons = createAccessibilityButtons(
    () => setFontSize((v) => Math.min(115, v + 5)),
    () => setFontSize((v) => Math.max(90, v - 5)),
    () => {
      setFontSize(100);
      setHighContrast(false);
      setInvert(false);
      setGrayscale(false);
      setUnderlineLinks(false);
      setReadableFont(false);
    },
    grayscale,
    setGrayscale,
    highContrast,
    setHighContrast,
    invert,
    setInvert,
    underlineLinks,
    setUnderlineLinks,
    readableFont,
    setReadableFont,
  );

  return (
    <div className="fixed bottom-16 left-0 z-[999999] flex items-center">
      <Button
        onClick={() => setOpen((v) => !v)}
        className="h-10 w-9 rounded-r-full rounded-l-none border border-amber-300/30 bg-[#17130e] p-0 text-amber-300 shadow-[0_8px_24px_rgba(0,0,0,0.3)] transition-colors hover:bg-[#2a2115]"
        aria-label={t("title")}
        aria-expanded={open}
        aria-controls="sv-accessibility-panel"
      >
        <BsUniversalAccessCircle />
      </Button>

      {open && (
        <div
          ref={panelRef}
          id="sv-accessibility-panel"
          role="dialog"
          aria-label={t("title")}
          className="ml-2 w-56 rounded-xl border border-amber-400/20 bg-[#171717] p-3 text-white shadow-[0_18px_55px_rgba(0,0,0,0.45)]"
        >
          <div className="mb-3 border-b border-white/10 pb-2 font-semibold tracking-wide text-amber-300">{t("title")}</div>

          {buttons.map(({ id, icon, onClick, selected }) => (
            <ActionItem
              key={id}
              label={t(id)}
              icon={icon}
              onClick={onClick}
              selected={selected}
            />
          ))}
        </div>
      )}
    </div>
  );
}
