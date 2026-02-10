import AppScaffold from "@/components/layout/AppScaffold";
import { TText } from "@/components/themed";
import WhatsappTile, {
  WhatsappTileProps,
} from "@/components/whatsapp/WhatsappTile";
import WhatsappTileStack, {
  WhatsappTileStackProps,
} from "@/components/whatsapp/WhatsappTileStack";
import Animated from "react-native-reanimated";

export default function Whatsapp() {
  return (
    <AppScaffold
      noScroll
      hideBack
      rootViewProps={{
        className: "bg-[#0d1015]",
      }}
      title={
        <TText variant="pure" className="text-3xl font-semibold">
          Whatsapp
        </TText>
      }
    >
      <Animated.ScrollView>
        {data.map((item, i) =>
          "items" in item ? (
            <WhatsappTileStack key={i} title={item.title} items={item.items} />
          ) : (
            <WhatsappTile key={i} {...item} />
          )
        )}
      </Animated.ScrollView>
    </AppScaffold>
  );
}

const data: (WhatsappTileProps | WhatsappTileStackProps)[] = [
  {
    id: "1",
    name: "Lila Chen",
    message: "Let's catch up this weekend!",
    time: "04/15/2025",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    title: "Co-Workers",
    items: [
      {
        id: "2",
        name: "Marcus Lee",
        message: "Sent you the documents.",
        time: "04/14/2025",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
      },
      {
        id: "3",
        name: "Priya Singh",
        message: "Happy birthday! 🎉",
        time: "04/13/2025",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
      },
      {
        id: "4",
        name: "Tomás Rivera",
        message: "See you at the meeting tomorrow.",
        time: "04/12/2025",
        image: "https://randomuser.me/api/portraits/men/76.jpg",
      },
      {
        id: "5",
        name: "Andrew Joshua (ZeroDovel)",
        message: "I have pushed the updates.",
        time: "04/12/2025",
        image: "https://randomuser.me/api/portraits/men/50.jpg",
      },
    ],
  },
  {
    id: "6",
    name: "Ava Johnson",
    message: "Can you review my code?",
    time: "04/11/2025",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
  },
];
