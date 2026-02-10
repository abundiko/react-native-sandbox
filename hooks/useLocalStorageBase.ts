import { useStorageContext } from "@/components/basic/StorageWrapper";
import { MMKV_DEFAULT_CONFIG } from "@/lib/mmkv";
import { useCallback, useEffect, useState } from "react";
import { useMMKV } from "react-native-mmkv";

export type UseSessionOptions<T> = {
  defaultValue: T;
  jsonSerialize?: boolean;
};

export function useLocalStorageBase<T = any>(
  key: string,
  { defaultValue, jsonSerialize = false }: UseSessionOptions<T>
) {
  const mmkv = useMMKV(MMKV_DEFAULT_CONFIG);
  const { setStorage, storage } = useStorageContext();

  const [state, setState] = useState<T>((storage[key] as T) ?? defaultValue);

  useEffect(() => {
    setState(storage[key] as T);
  }, [key, storage]);

  /**
   * Initializes the session with the stored value or the default value if nothing is stored.
   * @returns The value stored in the session or the default value if nothing is stored.
   */
  function init() {
    const _data = mmkv.getString(key);

    if (_data) return (jsonSerialize ? JSON.parse(_data) : _data) as T;
    else {
      return defaultValue;
    }
  }

  function initialize() {
    const data = init();
    const obj = { [key]: data };
    setStorage((old) => {
      return { ...old, ...obj };
    });
  }

  const setData = useCallback(
    (newData: T | ((old: T) => T)) => {
      let _newData: T;

      if (typeof newData === "function") {
        _newData = (newData as (old: T) => T)(storage[key] as T);
      } else {
        _newData = newData;
      }

      mmkv.set(
        key,
        jsonSerialize ? JSON.stringify(_newData) : (_newData as any)
      );
      setStorage((old) => ({ ...old, [key]: _newData }));
    },
    [storage, key, jsonSerialize, setStorage, mmkv]
  );

  function deleteData() {
    mmkv.delete(key);
    setStorage({ ...storage, [key]: defaultValue });
  }

  return { state, setData, deleteData, initialize };
}
