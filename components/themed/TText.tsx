import { cls } from "@/constants";
import { cn } from "@/lib/cn";
import { Text, TextProps } from "react-native";

type TTextProps = TextProps & {
  variant?: keyof typeof cls.text;
};

export default function TText({
  variant,
  style,
  className,
  ...props
}: TTextProps) {
  return (
    <Text
      style={[style]}
      className={cn(
        `${variant ? cls.text[variant] : ""} font-normal  ${className}`
      )}
      {...props}
    />
  );
}
