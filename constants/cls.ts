// classnames for reusability
const buttonClass =
  " px-6 flex-row items-center justify-center border " as const;

const pillClass = "font-medium rounded-3xl px-1.5 py-0.5 text-[10px] " as const;

export const cls = {
  border: {
    class: "border-black/10 dark:border-white/10",
    class20: "border-black/20 dark:border-white/20",
    class40: "border-black/40 dark:border-white/40",
    class50: "border-black/50 dark:border-white/50",
    class60: "border-black/60 dark:border-white/60",
  },
  bg: {
    base: "bg-old_lace dark:bg-raisin_black",
    pure: "bg-white dark:bg-black",
    pureAlt: "bg-black dark:bg-white",
    grey100: "bg-gray-100 dark:bg-gray-950",
    grey200: "bg-gray-200 dark:bg-gray-900",
    grey300: "bg-gray-300 dark:bg-gray-800",
    opacified: "bg-black/10 dark:bg-white/10",
    danger: "bg-red-400 dark:bg-red-800",
  },
  text: {
    pure: "text-black dark:text-white",
    base: "text-black/90 dark:text-white/90",
    shade100: "text-black/80 dark:text-white/80",
    shade200: "text-black/70 dark:text-white/70",
    shade300: "text-black/60 dark:text-white/60",
    shade400: "text-black/50 dark:text-white/50",
    primary: "text-primary",
  },
  pill: {
    success: `${pillClass} bg-green-500/20 text-green-600 dark:text-green-400`,
    error: `${pillClass} bg-red-500/20 text-red-600 dark:text-red-400`,
    warning: `${pillClass} bg-yellow-500/20 text-yellow-600 dark:text-yellow-400`,
    info: `${pillClass} bg-blue-500/20 text-blue-600 dark:text-blue-400`,
  },
  btn: {
    buttonClass,
    tabActive:
      buttonClass +
      "py-[2.5%] rounded-3xl bg-raisin_black dark:bg-old_lace border-transparent dark:border-transparent",
    tabActiveText: "text-gray-100 dark:text-gray-800 font-medium text-base",
    tabInActive:
      buttonClass +
      "py-[2.5%] rounded-3xl bg-transparent border-transparent dark:border-transparent",
    tabInActiveText: "text-gray-700 dark:text-gray-300 font-medium text-base",
    primaryClass:
      buttonClass +
      "py-[4%] rounded-[35px] bg-primary dark:bg-primary border-transparent dark:border-transparent",
    primaryTextClass: "text-black font-medium text-base",
    primaryAltClass:
      buttonClass + "py-3 rounded-[35px] bg-primary/20 border-primary",
    primaryBorderClass: buttonClass + "py-3 rounded-xl border-primary",
    secondaryClass:
      buttonClass + "py-3 rounded-[35px] bg-secondary border-secondary",
    secondaryTextClass: "text-white font-medium",
    secondaryAltClass:
      buttonClass + "py-3 rounded-[35px] bg-secondary/20 border-secondary",
    secondaryBorderClass: buttonClass + "py-3 rounded-[35px] border-secondary",
    secondaryBorderTextClass: "text-secondary font-medium",
    iconClass: "h-10 w-10 rounded-lg items-center justify-center",
    selectClass:
      "px-4 py-2.5 rounded-[30px] bg-primary/20 flex-row items-center",
    dangerClass: buttonClass + "rounded-xl bg-red-300 py-3 dark:bg-red-800",
  },
  input: {
    className:
      "px-4 py-4 rounded-xl bg-transparent text-dark dark:text-light font-normal",
    borderClassName: "border border-neutral-300 dark:border-neutral-800",
    underline:
      "border-b border-black/40 dark:border-white/40 text-gray-800 dark:text-gray-100",
    searchClassName:
      "px-4 py-2.5 rounded-3xl bg-black/10 dark:bg-white/10 text-dark/80 dark:text-light/80",
    pinClass:
      "border border-neutral-300 dark:border-neutral-800 rounded-xl bg-transparent text-dark dark:text-light",
  },
  message: {
    errorClass:
      "text-red-800 bg-red-100 px-3 py-3 rounded-lg mb-4 dark:text-red-800",
    successClass:
      "text-green-800 bg-green-100 px-3 py-3 rounded-lg mb-4 dark:text-green-800",
  },
  modal: {
    class: "absolute top-1/2 left-1/2 ",
  },
  skeletonClass: "bg-neutral-400 dark:bg-neutral-700 rounded-xl",
  group: {
    base: "rounded-3xl bg-white dark:bg-white/10 overflow-hidden",
  },
} as const;
