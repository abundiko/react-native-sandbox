import { useTailwind } from 'nativewind';
import React from 'react';
import * as Progress from 'react-native-progress';

export default function LinearProgress() {
  const tw:any = useTailwind({
    flatten: true,
    className: "text-primary"
  })[0]

  return (
    <Progress.Bar
      useNativeDriver
      animationType="timing"
      indeterminate
      height={3}
      borderColor="#00000000"
      color={tw.color}
      width={null}
    />
  );
}
