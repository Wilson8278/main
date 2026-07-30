import React, { useMemo } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { ThemeColors } from '../../../constants/colors';
import { useTheme } from '../../../hooks/useTheme';
import { TIME_OPTIONS } from '../../../mocks/workingHours';

interface Props {
  visible: boolean;
  value: string;
  onSelect: (time: string) => void;
  onClose: () => void;
}

const TimePickerModal = ({ visible, value, onSelect, onClose }: Props) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <View style={styles.grabber} />
          <Text style={styles.title}>{t('workingHours.selectTime')}</Text>
          <FlatList
            data={TIME_OPTIONS}
            keyExtractor={item => item}
            showsVerticalScrollIndicator={false}
            style={styles.list}
            initialScrollIndex={Math.max(0, TIME_OPTIONS.indexOf(value) - 3)}
            getItemLayout={(_, index) => ({
              length: 48,
              offset: 48 * index,
              index,
            })}
            renderItem={({ item }) => {
              const active = item === value;
              return (
                <Pressable
                  style={[styles.option, active && styles.optionActive]}
                  onPress={() => {
                    onSelect(item);
                    onClose();
                  }}
                >
                  <Text
                    style={[styles.optionText, active && styles.optionTextActive]}
                  >
                    {item}
                  </Text>
                </Pressable>
              );
            }}
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.4)',
      justifyContent: 'flex-end',
    },
    sheet: {
      backgroundColor: c.surface,
      borderTopLeftRadius: 22,
      borderTopRightRadius: 22,
      paddingHorizontal: 20,
      paddingBottom: 28,
      paddingTop: 10,
      maxHeight: '60%',
    },
    grabber: {
      alignSelf: 'center',
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: c.border,
      marginBottom: 12,
    },
    title: {
      fontSize: 16,
      fontWeight: '800',
      color: c.text,
      marginBottom: 8,
    },
    list: {
      flexGrow: 0,
    },
    option: {
      height: 48,
      justifyContent: 'center',
      paddingHorizontal: 12,
      borderRadius: 12,
    },
    optionActive: {
      backgroundColor: c.primary,
    },
    optionText: {
      fontSize: 16,
      color: c.text,
      fontWeight: '500',
    },
    optionTextActive: {
      color: c.onPrimary,
      fontWeight: '700',
    },
  });

export default TimePickerModal;
