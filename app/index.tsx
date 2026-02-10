import AppScaffold from "@/components/layout/AppScaffold";
import { TText } from "@/components/themed";
import WelcomeCard, {
  WelcomeCardProps,
} from "@/components/welcome/WelcomeCard";
import { useComponentLayoutSize } from "@/hooks/useComponentLayoutSize";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, View } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function Index() {
  const [scrollContainerSize, onLayout] = useComponentLayoutSize();
  const [page, setPage] = useState(0);
  const offset = useSharedValue(0);
  const handler = useAnimatedScrollHandler((event) => {
    const xOffset = event.contentOffset.x;
    offset.value = xOffset;
  });

  const animatedStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      offset.value,
      [0, 1, 2].map((i) => i * (scrollContainerSize?.width ?? 1)),
      itemColors
    );
    return { backgroundColor };
  });

  const handleScrollEnd = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const currentPage =
      Math.round(offsetX / (scrollContainerSize?.width ?? 1)) + 1;
    setPage(currentPage);
  };

  // console.log({ page });

  return (
    <AppScaffold
      hideAppbar
      noScroll
      rootViewProps={{
        variant: "pure",
      }}
    >
      <View className="flex-1 bg-black relative">
        <View className="flex-1 relative">
          {items.map((item, index) => (
            <WelcomeCard
              key={index}
              {...item}
              index={index}
              offset={offset}
              page={page}
              maxSize={scrollContainerSize?.width}
            />
          ))}
          <Animated.ScrollView
            onLayout={onLayout}
            onScroll={handler}
            scrollEventThrottle={16}
            horizontal
            pagingEnabled
            onMomentumScrollEnd={handleScrollEnd}
            className={"flex-1 flex-row"}
          >
            {items.map((item, index) => (
              <View
                key={index}
                style={{ width: scrollContainerSize?.width }}
                className=" h-full"
              ></View>
            ))}
          </Animated.ScrollView>
          <View className="absolute bottom-0 left-0 right-0 p-8">
            <AnimatedPressable
              onPress={(_) => router.navigate("/whatsapp")}
              className=" py-4 px-4 rounded-full bg-white z-10"
              style={animatedStyle}
            >
              <TText variant="pure" className="text-center">
                I&apos;m Ready!
              </TText>
            </AnimatedPressable>
          </View>
        </View>
      </View>
    </AppScaffold>
  );
}

const items: Pick<
  WelcomeCardProps,
  "title" | "subtitle" | "image" | "bgImage" | "color"
>[] = [
  {
    title: "AI, but Make It Cute",
    subtitle:
      "Your digital bestie who actually replies faster than your crush.",
    image: require("@/assets/images/welcome/green.png"),
    bgImage: require("@/assets/images/welcome/green-gradient.png"),
    color: "#04860e",
  },
  {
    title: "No Cap, Just Smart",
    subtitle: "Think of it as brain power on steroids, minus the side effects.",
    image: require("@/assets/images/welcome/red.png"),
    bgImage: require("@/assets/images/welcome/red-gradient.png"),
    color: "#b90000",
  },
  {
    title: "Big Brain Energy",
    subtitle: "Helping you flex that 200 IQ without breaking a sweat.",
    image: require("@/assets/images/welcome/blue.png"),
    bgImage: require("@/assets/images/welcome/blue-gradient.png"),
    color: "#0c14d7",
  },
];
const itemColors = items.map((item) => item.color);
