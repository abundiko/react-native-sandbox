// import { AppToast } from "@/components/AppToast";
import { useNavigation, useSegments } from "expo-router";
import { useEffect, useState } from "react";

export type UseBackHandlerParams = {
  allowBack?: boolean | (() => boolean);
  onBack?: () => void;

  allowTwoTries?: boolean;
  onFirstTry?: () => void;
  onRouteChange?: (segments: string[]) => void;
};

export function useBackHandler({
  allowBack = false,
  onBack,
  allowTwoTries,
  onFirstTry,
  onRouteChange,
}: UseBackHandlerParams) {
  const [tries, setTries] = useState(2);
  const segments = useSegments();
  useEffect(() => {
    onRouteChange?.(segments);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [segments]);  

  const navigation = useNavigation();
  useEffect(() => {
    const navListener = (e: any) => {
      // console.log("NAV:", e.data.action.type);

      if (e.data.action.type === "GO_BACK") {
        if (allowTwoTries) {
          if (tries > 0) {
            e.preventDefault();
            if (onFirstTry) onFirstTry();
            else {
              // AppToast.default("press back again to exit");
              // console.log("attemt to go back");
            }
            setTries((v) => v - 1);
            setTimeout(() => resetTries(), 2000);
          } else {
          }
        } else {
          // console.log("trying to go back");

          onBack?.();
          const allow =
            typeof allowBack === "function" ? allowBack() : allowBack;

          if (!allow) {
            e.preventDefault();
          }
        }
      }
    };

    // console.log("adding listener");
    navigation.addListener("beforeRemove", navListener);

    return () => {
      // console.log("removing listener");

      navigation.removeListener("beforeRemove", navListener);
    };
  }, [
    allowBack,
    onBack,
    allowTwoTries,
    onFirstTry,
    tries,
    onRouteChange,
    navigation,
  ]);

  function resetTries() {
    setTries(1);
  }

  return { resetTries };
}
