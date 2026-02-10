import { useAppTheme } from "@/hooks/useAppTheme";
import { StatusBar, StatusBarProps } from "react-native";

export default function TStatusBar(props: StatusBarProps) {
  const { statusBar } = useAppTheme();
  return (
    <StatusBar
      {...props}
      translucent
      backgroundColor={"#00000000"}
      barStyle={statusBar === "light" ? "light-content" : "dark-content"}
    />
  );
}
