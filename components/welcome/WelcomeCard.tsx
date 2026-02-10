import { LinearGradient } from "expo-linear-gradient";
import { Image, View } from "react-native";
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useDerivedValue,
  withSpring,
} from "react-native-reanimated";
import { TText } from "../themed";

export type WelcomeCardProps = {
  title: string;
  subtitle: string;
  image: any;
  bgImage: any;
  index: number;
  page: number;
  color:string;
  maxSize?: number;
  offset: SharedValue<number>;
};

export default function WelcomeCard({
  image,
  title,
  subtitle,
  index,
  bgImage,
  page: currentPage,
  maxSize = 0,
  offset,
}: WelcomeCardProps) {
  const thisPage = index + 1;

  const points = useDerivedValue(() => {
    const start = maxSize * (thisPage - 1);
    const end = maxSize * thisPage;
    return [
      start - maxSize * 0.2,
      start,
      end - maxSize * 1.8,
      end + maxSize * 0,
    ];
  }, [maxSize, thisPage]);

  const animatedParentStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      offset.value,
      points.value,
      [0, 1, 1, 0],
      "clamp"
    );
    return { opacity };
  }, [points, offset]);
  const animatedTitleStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      offset.value,
      points.value,
      [0.8, 1, 1, 0.8],
      "clamp"
    );
    const translateY = interpolate(
      offset.value,
      points.value,
      [-50, 0, 0, -50],
      "clamp"
    );
    return {
      transform: [
        { scale: withSpring(scale) },
        { translateY: withSpring(translateY) },
      ],
    };
  }, [points, offset]);
  const animatedSubTitleStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      offset.value,
      points.value,
      [0.5, 1, 1, 0.5],
      "clamp"
    );
    const translateY = interpolate(
      offset.value,
      points.value,
      [-100, 0, 0, -100],
      "clamp"
    );
    return {
      transform: [
        { scale: withSpring(scale) },
        { translateY: withSpring(-translateY) },
      ],
    };
  }, [points, offset]);
  const animatedImageStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      offset.value,
      points.value,
      [1.1, 1, 1, 1.1]
      // "clamp"
    );
    const rotate = interpolate(
      offset.value,
      points.value,
      [20, 0, 0, 20],
      "clamp"
    );
    return {
      transform: [
        { scale: withSpring(scale) },
        { rotate: withSpring(-rotate + "deg") },
      ],
    };
  }, [points, offset]);

  return (
    <Animated.View className="absolute inset-0" style={animatedParentStyle}>
      <View className="absolute inset-0 flex-1">
        <Image
          source={bgImage}
          className={"h-full w-full absolute inset-0 opacity-50"}
        />
      </View>
      <LinearGradient
        colors={["#000000", "#00000000", "#000000"]}
        dither={false}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          flex: 1,
          height: "100%",
          width: "100%",
        }}
      />
      <View className="relative flex-1 justify-end p-5 pb-20" style={{ gap: 20 }}>
        <Animated.View style={animatedTitleStyle}>
          <TText variant="pure" className="font-semibold text-4xl text-center">
            {title}
          </TText>
        </Animated.View>
        <Animated.View
          style={animatedImageStyle}
          className="w-full aspect-square p-1 rounded-full overflow-hidden"
        >
          <Image
            className="flex-1 w-full h-full aspect-square rounded-full overflow-hidden"
            resizeMode="cover"
            source={image}
          />
        </Animated.View>
        <Animated.View style={animatedSubTitleStyle}>
          <TText
            variant="shade300"
            className=" text-center text-2xl font-[default]"
          >
            {subtitle}
          </TText>
        </Animated.View>
        <Animated.View
          className={
            index === 0
              ? "bg-blue-400/50"
              : index === 1
              ? "bg-red-400/50"
              : "bg-green-400/50"
          }
        />
      </View>
    </Animated.View>
  );
}
