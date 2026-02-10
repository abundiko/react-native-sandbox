import { useEffect, useState } from "react";
import { AppState, AppStateStatus } from "react-native";
import { useLSStoredSettings } from "./useLocalStorage";

export function useBioAuthHandler() {
  const { state: ss } = useLSStoredSettings();

  const [hasDoneBioAuth, setHasDoneBioAuth] = useState(() => {
    return !(ss.hasBiometrics && ss.loginWithBiometrics);
  });

  useEffect(() => {
    const ev = (newState: AppStateStatus) => {
      if (newState === "active" && hasDoneBioAuth)
        setHasDoneBioAuth(!(ss.hasBiometrics && ss.loginWithBiometrics));
    };

    const changeEv = AppState.addEventListener("change", ev);

    return () => {
      changeEv.remove();
    };
  }, [hasDoneBioAuth, ss.hasBiometrics, ss.loginWithBiometrics]);

  return { hasDoneBioAuth, setHasDoneBioAuth };
}
