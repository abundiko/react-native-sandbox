import { cls, Colors } from "@/constants";
import { useColorScheme, useTailwind } from "nativewind";
import { useMemo } from "react";
import { ImageStyle, Platform, TextStyle, ViewStyle } from "react-native";

export function useTw(className: string) {
  return useTailwind({
    flatten: true,
    className,
  })[0] as ViewStyle & TextStyle & ImageStyle;
}

export function useAppTheme() {
  const { colorScheme } = useColorScheme();
  const bg = useTw(cls.bg.base).backgroundColor?.toString() ?? "#fff";
  const bgPure = useTw(cls.bg.pure).backgroundColor?.toString() ?? "#fff";
  const bgPureOpposite =
    useTw(cls.bg.pureAlt).backgroundColor?.toString() ?? "#fff";
  const bgGrey = useTw(cls.bg.grey300).backgroundColor?.toString() ?? "#ededed";
  const primary = useTw(cls.text.primary).color?.toString() ?? Colors.primary;
  // const primaryActive = useTw(cls.text.primaryActiveClass).color?.toString() ?? Colors.primaryDark;
  const text = useTw(cls.text.base).color?.toString() ?? Colors.darker;
  const textLight = useTw(cls.text.shade100).color?.toString() ?? Colors.dark;
  const textLighter =
    useTw(cls.text.shade200).color?.toString() ?? Colors.darkGrey;

  const colors = useMemo(
    () => ({
      bg,
      bgPure,
      bgGrey,
      bgPureOpposite,
      primary,
      primaryActive: primary,
      text,
      textLight,
      textLighter,
      statusBar: colorScheme === "dark" ? "light" : "dark",
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [colorScheme]
  );

  const defaultStackOptions = {
    headerShown: false,
    animation: Platform.OS === "ios" ? "ios_from_right" : "ios_from_right",
    // navigationBarColor: colors.bg,
  } as any;

  return { ...colors, colorScheme, defaultStackOptions };
}
