import AppStack from "@/components/layout/AppStack";
import { useFonts } from "expo-font";

export default function RootLayout() {
  // let [fontsLoaded] = useFonts({
  //   AzonixBold: require("@/assets/fonts/Azonix.otf"),
  //   AzonixMedium: require("@/assets/fonts/Azonix.otf"),
  //   AzonixLight: require("@/assets/fonts/Azonix.otf"),
  //   Azonix: require("@/assets/fonts/Azonix.otf"),
  // });
  useFonts({
    GeneralSansBold: require("@/assets/fonts/GeneralSans-Bold.ttf"),
    GeneralSansSemibold: require("@/assets/fonts/GeneralSans-Semibold.ttf"),
    GeneralSansMedium: require("@/assets/fonts/GeneralSans-Medium.ttf"),
    GeneralSansLight: require("@/assets/fonts/GeneralSans-Light.ttf"),
    GeneralSans: require("@/assets/fonts/GeneralSans-Regular.ttf"),
  });

  return <AppStack screens={["index", "whatsapp"]} />;
}
