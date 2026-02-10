import { useAppTheme } from "@/hooks/useAppTheme";
import { Stack } from "expo-router";
import React from "react";
import { View } from "react-native";

export type AppStackProps = {
  screens: (
    | string
    | {
        title: string;
        name: string;
      }
  )[];
};

export default function AppStack({ screens }: AppStackProps) {
  const { bg, defaultStackOptions } = useAppTheme();

  return (
    <View className="flex-1" style={{ backgroundColor: bg }}>
      <Stack
        screenOptions={{
          contentStyle: {
            backgroundColor: bg,
          },
          ...defaultStackOptions,
        }}
      >
        {screens.map((screen) => {
          const name = typeof screen === "string" ? screen : screen.name;
          const title = typeof screen === "string" ? screen : screen.title;

          return (
            <Stack.Screen
              key={name}
              name={name}
              options={{
                ...defaultStackOptions,
                title,
              }}
            />
          );
        })}
      </Stack>
    </View>
  );
}
