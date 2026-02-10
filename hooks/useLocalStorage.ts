import { StoredCredentials, StoredSettings } from "@/types";
import { Account } from "@/types/user";
import { tags } from "@/utils";
import { useLocalStorageBase } from "./useLocalStorageBase";

type ColorSchemeSystem = "system" | "light" | "dark";

export function useLSTheme() {
  const session = useLocalStorageBase<ColorSchemeSystem>(tags.theme, {
    defaultValue: "system",
  });

  return {
    initTheme: session.initialize,
    theme: session.state,
    setTheme: session.setData,
  };
}

export function useLSCredentials() {
  const res = useLocalStorageBase<StoredCredentials>(tags.credentials, {
    defaultValue: {
      lastUpdate: "2025-01-01",
      lastHandledClipboardText: "",
    },
    jsonSerialize: true,
  });
  return res;
}

export function useLSAccount() {
  const res = useLocalStorageBase<Account | undefined>(tags.account, {
    defaultValue: undefined,
    jsonSerialize: true,
  });
  return res;
}

export function useLSStoredSettings() {
  const res = useLocalStorageBase<StoredSettings>(tags.settings, {
    defaultValue: {
      showWalletBalance: false,
      loginWithBiometrics: false,
      verifyTransactionsWithBiometrics: false,
      hasBiometrics: false,
    },
    jsonSerialize: true,
  });
  return res;
}

export function useLSAccessToken() {
  return useLocalStorageBase<string | null>(tags.accessToken, {
    defaultValue: null,
  });
}
