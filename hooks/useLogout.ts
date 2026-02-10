import { useStorageContext } from "@/components/basic/StorageWrapper";
import { BiometricManager } from "@/lib/biometric";
import { paths } from "@/utils";
import { useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import {
  useLSAccessToken,
  useLSCredentials,
  useLSStoredSettings,
} from "./useLocalStorage";

export function useLogout() {
  const qc = useQueryClient();
  const storage = useStorageContext();
  const { deleteData: deleteSS } = useLSStoredSettings();
  const { deleteData: deleteCredentials } = useLSCredentials();
  const { deleteData } = useLSAccessToken();
  async function logout() {
    await BiometricManager.deleteBiometricToken();
    router.dismissTo(paths.index);
    deleteSS();
    deleteCredentials();
    deleteData();
    storage.reset?.();
    qc.clear();
  }

  return logout;
}
