import { cls } from "@/constants";
import { cn } from "@/lib/cn";
import { useTailwind } from "nativewind";
import React from "react";
import {
  RefreshControl,
  ScrollView,
  ScrollViewProps,
  View,
} from "react-native";
import { TStatusBar, TView } from "../themed";
import { TViewProps } from "../themed/TView";
import LinearProgress from "../ui/LinearProgress";
import AppBar, { AppBarProps } from "./AppBar";
import { AppKeyboardSpace } from "./KeyboardSpace";

export type AppScaffoldProps = AppBarProps & {
  children?: React.ReactNode;
  underAppbar?: React.ReactNode;
  underBody?: React.ReactNode;
  noScroll?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  hideAppbar?: boolean;
  scrollViewProps?: ScrollViewProps;
  rootViewProps?: TViewProps;
};

export default function AppScaffold({
  title = "",
  children,
  underAppbar,
  underBody,
  noScroll = false,
  onRefresh,
  refreshing,
  hideAppbar = false,
  scrollViewProps,
  rootViewProps,
  ...appbarProps
}: AppScaffoldProps) {
  const tw: any = useTailwind({
    className: cls.bg.base,
    flatten: true,
  })[0];

  return (
    // opacity-40 scale-75 -translate-y-20 roundex-xl overflow-hidden
    <TView
      {...rootViewProps}
      variant={rootViewProps?.variant ?? "base"}
      style={rootViewProps?.style}
      className={cn(rootViewProps?.className, "flex-1")}
    >
      <TStatusBar />
      {!hideAppbar && <AppBar title={title} {...appbarProps} />}
      {underAppbar}
      <View className="h-1">{refreshing && <LinearProgress />}</View>
      <View className="flex-1">
        {noScroll ? (
          children
        ) : (
          <>
            <ScrollView
              {...scrollViewProps}
              refreshControl={
                <RefreshControl
                  refreshing={false} // Use refreshing state
                  onRefresh={onRefresh} // Attach onRefresh function
                  progressViewOffset={!!onRefresh ? -50 : -400}
                  progressBackgroundColor={tw.backgroundColor}
                />
              }
              keyboardShouldPersistTaps={
                scrollViewProps?.keyboardShouldPersistTaps ?? "handled"
              }
              className="flex-1"
            >
              <View className="h-3" />
              {children}
            </ScrollView>
            <AppKeyboardSpace />
          </>
        )}
      </View>
      {underBody}
    </TView>
  );
}
