import { TText } from "@/components/themed";
import { useAppTheme } from "@/hooks/useAppTheme";
import Feather from "@expo/vector-icons/Feather";
import { router } from "expo-router";
import { ReactNode } from "react";
import { Pressable, StatusBar, View } from "react-native";

export type AppBarProps = {
  title?: ReactNode | string;
  icons?: ReactNode;
  hideBack?: boolean;
  appbarHeight?: number;
};

export default function AppBar({
  title = "",
  hideBack = false,
  icons: children,
  appbarHeight = 70,
}: AppBarProps) {
  const { statusBar } = useAppTheme();
  const canGoBack = router.canGoBack();

  return (
    <>
      <View
        style={{
          height: appbarHeight + (StatusBar.currentHeight ?? 12),
          paddingTop: StatusBar.currentHeight ?? 12,
          zIndex: 5,
        }}
        className="flex-row items-center justify-between px-4 w-full"
      >
        {!hideBack && canGoBack && <BackButton />}
        <View className="flex-1 flex-row items-center justify-between pl-2">
          {typeof title == "string" ? (
            <TText className="flex-1 font-medium text-lg tracking-wider">
              {title}
            </TText>
          ) : (
            title
          )}
          <View className="flex-row items-center justify-end">{children}</View>
        </View>
      </View>
    </>
  );
}

export function BackButton() {
  const { text } = useAppTheme();

  return (
    <Pressable
      onPress={() => {
        router.back();
      }}
      style={{
        height: 40,
        width: 40,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Feather name="chevron-left" size={24} color={text} />
    </Pressable>
  );
}
