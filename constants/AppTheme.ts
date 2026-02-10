import { Platform } from 'react-native';
// import { ANIMATION_CONFIGS } from '@gorhom/bottom-sheet';

// Constants
// export const bottomSheetAnimationConfig = {...ANIMATION_CONFIGS, reduceMotion: ReduceMotion.Never};

export const AppTheme = {
  modal: (bg: string) => ({
    backgroundStyle: { backgroundColor: bg, borderTopLeftRadius: 30, borderTopRightRadius: 30 },
    style: { backgroundColor: bg, borderTopLeftRadius: 30, borderTopRightRadius: 30 },
    handleStyle: { backgroundColor: bg, borderTopLeftRadius: 30, borderTopRightRadius: 30 },
    handleIndicatorStyle: { backgroundColor: '#99999999' },
  }),
  defaultStackOptions: {
    headerShown: false,
    animation: Platform.OS === 'ios' ? 'ios_from_right' : 'fade_from_bottom',
    // navigationBarColor: useAppTheme().bg
  } as any,
};


