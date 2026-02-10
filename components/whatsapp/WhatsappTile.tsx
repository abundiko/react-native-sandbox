import { Image, View } from "react-native";
import { TText } from "../themed";

export type WhatsappTileProps = {
  id: string;
  name: string;
  message: string;
  time: string;
  image: string;
};

export default function WhatsappTile({
  name,
  message,
  time,
  image,
}: WhatsappTileProps) {
  return (
    <>
      <View className="flex-row px-5 py-3" style={{ gap: 12 }}>
        <Image
          source={{
            uri: image,
          }}
          className="rounded-full aspect-square w-12 h-12"
          resizeMethod="scale"
          resizeMode="cover"
        />
        <View className="flex-1">
          <View className="flex-row items-center justify-between mb-1">
            <View className="flex-1">
              <TText variant="pure" className="font-medium text-xl">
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
        </View>
      </View>
    </>
  );
}
