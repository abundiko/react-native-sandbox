import { Rect, useBoundingClientRect } from "@/hooks/useBoundingClientRect";
import { useEffect, useMemo, useRef, useState } from "react";
import { Modal, ScrollView, StatusBar, View } from "react-native";
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  ZoomInEasyUp,
} from "react-native-reanimated";
import { TText } from "../themed";
import { WhatsappTileProps } from "./WhatsappTile";
import WhatsappTileAnimated from "./WhatsappTileAnimated";

export type WhatsappTileStackProps = {
  items: WhatsappTileProps[];
  title: string;
  open?: boolean;
};

export default function WhatsappTileStack({
  items,
  title,
  open = false,
}: WhatsappTileStackProps) {
  const [expanded, setExpanded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const parentRef = useRef<View>(null);
  const [rect, updateRect] = useBoundingClientRect(parentRef);

  const space = useSharedValue(0);

  const coverStyle = useAnimatedStyle(() => {
    return {
      opacity: !expanded
        ? withTiming(1, { duration: 150 })
        : withTiming(0, {
            duration: 150,
          }),
      transform: [
        {
          scaleY: !expanded
            ? withSpring(1, { damping: 90 })
            : withSpring(0, { damping: 90 }),
        },
      ],
    };
  }, [expanded]);

  const subtitle = useMemo(() => {
    const names = items.map((item) => item.name);
    if (names.length <= 3) {
      return names.join(", ");
    }
    const firstThree = names.slice(0, 3).join(", ");
    const othersCount = names.length - 3;
    return `${firstThree}, +${othersCount}`;
  }, [items]);

  useEffect(() => {
    // console.log("hmm", { open, rect });

    if (open && rect) {
      setExpanded(true);
      space.value = withTiming((rect?.height ?? 1) * (items.length - 1), {
        duration: 300,
      });
    }
  }, [open, rect, space, items]);

  function toggle() {
    if (expanded) {
      space.value = withTiming(0, { duration: 300 });
      setExpanded(false);
    } else {
      space.value = withTiming((rect?.height ?? 1) * (items.length - 1), {
        duration: 300,
      });
      setExpanded(true);
    }
  }

  function openModal() {
    setShowModal(true);
    toggle();
  }

  function hideModal() {
    toggle();
    setTimeout(() => {
      setShowModal(false);
    }, 50);
  }

  return (
    <>
      <Animated.View
        className="relative"
        onLayout={updateRect}
        ref={parentRef}
        style={{
          marginBottom: open ? space : 0,
        }}
      >
        {items.map((item, i) => (
          <WhatsappTileAnimated
            key={item.id + i}
            index={i}
            visible={expanded}
            baseHeight={rect?.height}
            {...item}
          />
        ))}
        <Animated.View
          onTouchEnd={() => {
            if (!expanded) openModal();
          }}
          style={coverStyle}
          className={
            "absolute inset-0 w-full h-full px-5 flex-row items-center"
          }
        >
          <View className="ml-[60px]">
            <TText
              variant="pure"
              numberOfLines={1}
              className="font-medium text-xl mr-2 mb-1"
            >
              {title}
            </TText>
            <TText variant="shade200" numberOfLines={1} className=" text-sm">
              {subtitle}
            </TText>
          </View>
        </Animated.View>
      </Animated.View>
      {rect && (
        <Modal
          transparent
          animationType="none"
          visible={showModal}
          statusBarTranslucent
        >
          <WhatsappStackModal
            onClose={hideModal}
            rect={rect}
            expanded={expanded}
            whatsappStackProps={{
              items,
              title,
            }}
          />
        </Modal>
      )}
    </>
  );
}

type WhatsappStackModalProps = {
  onClose: () => void;
  rect: Rect;
  expanded: boolean;
  whatsappStackProps: WhatsappTileStackProps;
};

function WhatsappStackModal({
  onClose,
  rect,
  expanded,
  whatsappStackProps,
}: WhatsappStackModalProps) {
  const sbHeight = StatusBar.currentHeight ?? 12;
  const top = useSharedValue(rect.y + sbHeight);
  const height = useSharedValue(rect.height);
  const width = useSharedValue(rect.width);
  const pl = useSharedValue(0);

  useEffect(() => {
    if (expanded) {
      height.value = withTiming(300, { duration: 300 });
      width.value = withTiming(rect.width - (20 + 20), { duration: 300 });
      pl.value = withTiming(20, { duration: 300 });
    } else {
      height.value = withTiming(rect.height, { duration: 300 });
      width.value = withTiming(rect.width, { duration: 300 });
    }
  }, [expanded, top, height, rect, width, pl]);

  function handleClose() {
    height.value = withTiming(rect.height, { duration: 300 });
    width.value = withTiming(rect.width, { duration: 300 });
    pl.value = withTiming(0, { duration: 300 });
    width.value = withTiming(rect.width, { duration: 300 });
    onClose();
  }

  return (
    <>
      <View className="flex-1 relative">
        <Animated.View
          entering={FadeIn.duration(300)}
          exiting={FadeOut.duration(300)}
          onTouchEnd={handleClose}
          className="bg-black/80 flex-1 justify-start px-5"
        >
          <Animated.View entering={ZoomInEasyUp.springify()}>
            <TText variant="pure" className="font-semibold text-3xl mt-10">
              {whatsappStackProps.title}
            </TText>
          </Animated.View>
        </Animated.View>
        <Animated.View
          className={"absolute overflow-hidden w-full bg-[#0d1015] rounded-xl"}
          style={{
            top,
            height,
            width,
            left: pl,
          }}
        >
          <ScrollView className="overflow-hidden">
            <WhatsappTileStack {...whatsappStackProps} open />
          </ScrollView>
        </Animated.View>
      </View>
    </>
  );
}
