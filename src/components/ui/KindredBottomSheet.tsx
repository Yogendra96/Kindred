import React, { useCallback, useEffect, useRef } from 'react';
import type { ViewStyle, StyleProp } from 'react-native';
import { StyleSheet } from 'react-native';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetView,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';

interface KindredBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  snapPoints?: (string | number)[];
  scrollable?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

/**
 * Shared dark spatial bottom sheet backed by @gorhom/bottom-sheet.
 * Supports smooth native pan-down dismissal and keyboard-aware sheet shifting.
 */
export const KindredBottomSheet: React.FC<KindredBottomSheetProps> = ({
  visible,
  onClose,
  snapPoints = ['72%', '92%'],
  scrollable = true,
  contentContainerStyle,
  children,
}) => {
  const sheetRef = useRef<BottomSheetModal>(null);

  useEffect(() => {
    if (visible) {
      sheetRef.current?.present();
    } else {
      sheetRef.current?.dismiss();
    }
  }, [visible]);

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior='close'
        opacity={0.72}
      />
    ),
    [],
  );

  return (
    <BottomSheetModal
      ref={sheetRef}
      snapPoints={snapPoints}
      enablePanDownToClose
      keyboardBehavior='interactive'
      keyboardBlurBehavior='restore'
      android_keyboardInputMode='adjustResize'
      onDismiss={onClose}
      backdropComponent={renderBackdrop}
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.handleIndicator}
    >
      {scrollable ? (
        <BottomSheetScrollView
          contentContainerStyle={[styles.content, contentContainerStyle]}
          keyboardShouldPersistTaps='handled'
        >
          {children}
        </BottomSheetScrollView>
      ) : (
        <BottomSheetView style={[styles.content, contentContainerStyle]}>
          {children}
        </BottomSheetView>
      )}
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  background: {
    backgroundColor: '#141A22',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  handleIndicator: {
    backgroundColor: 'rgba(56, 239, 125, 0.6)',
    width: 44,
    height: 4,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 36,
  },
});

export default KindredBottomSheet;
