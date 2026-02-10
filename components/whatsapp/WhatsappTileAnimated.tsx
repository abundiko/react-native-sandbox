import { View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useDerivedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { TText } from "../themed";
import { WhatsappTileProps } from "./WhatsappTile";

export type WhatsappTileAnimatedProps = WhatsappTileProps & {
  index: number;
  visible?: boolean;
  baseHeight?: number;
};

export default function WhatsappTileAnimated({
  name,
  message,
  time,
  image,
  visible,
  index,
  baseHeight = 0,
}: WhatsappTileAnimatedProps) {
  const opacity = useDerivedValue(() => {
    return visible
      ? withDelay(
          20 * index,
          withTiming(1, {
            duration: 300,
            easing: Easing.ease,
          })
        )
      : withTiming(0, {
          duration: 100,
          easing: Easing.ease,
        });
  }, [visible]);

  const imageStyle = useAnimatedStyle(() => {
    if (index === 2)
      return {
        transform: [
          {
            scale: visible ? withSpring(1) : withSpring(0.5),
          },
          {
            translateX: visible ? withSpring(0) : withSpring(25),
          },
          {
            translateY: visible ? withSpring(0) : withSpring(25),
          },
        ],
      };
    if (index === 1)
      return {
        transform: [
          {
            scale: visible ? withSpring(1) : withSpring(0.6),
          },
          {
            translateX: visible ? withSpring(0) : withSpring(20),
          },
          {
            translateY: visible ? withSpring(0) : withSpring(-20),
          },
        ],
      };
    if (index === 0)
      return {
        transform: [
          {
            scale: visible ? withSpring(1) : withSpring(0.7),
          },
          {
            translateX: visible ? withSpring(0) : withSpring(-10),
          },
          {
            translateY: visible ? withSpring(0) : withSpring(0),
          },
        ],
      };
    else return {};
  }, [index, visible]);

  const top = useDerivedValue(() => {
    return visible
      ? withSpring(baseHeight * index, { damping: 80 })
      : withSpring(0, { damping: 80 });
  }, [visible, index, baseHeight]);

  return (
    <Animated.View
      style={{
        position: index === 0 ? "relative" : "absolute",
        top,
        left: 0,
        right: 0,
      }}
    >
      <Animated.View
        style={{
          opacity: index < 3 ? 1 : opacity,
          gap: 12,
        }}
        className="flex-row px-5 py-3"
      >
        <View className="aspect-square w-12 h-12">
          <Animated.Image
            source={{
              uri: image,
            }}
            style={[
              imageStyle,
              {
                borderWidth: 2,
                borderColor: "#0d1015",
              },
            ]}
            className="rounded-full w-full h-full"
            resizeMethod="scale"
            resizeMode="cover"
          />
        </View>
        <Animated.View
          style={{
            opacity,
          }}
          className="flex-1"
        >
          <View className="flex-row items-center justify-between mb-1">
            <View className="flex-1">
              <TText
                variant="pure"
                numberOfLines={1}
                className="font-medium text-xl mr-2"
              >
                {name}
              </TText>
            </View>
            <TText variant="shade300" className=" text-sm">
              {time}
            </TText>
          </View>
          <View className="flex-row items-start">
            <TText variant="shade200" numberOfLines={1} className=" text-sm">
              {message}
            </TText>
          </View>
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}
