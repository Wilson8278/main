import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import { useTheme } from '../../../hooks/useTheme';
import { IncomeSummary } from '../../../types/income';

// --- tiny pure-JS horizontal gradient (no native gradient lib needed) ---
const hexToRgb = (h: string) => {
  const s = h.replace('#', '');
  return [
    parseInt(s.slice(0, 2), 16),
    parseInt(s.slice(2, 4), 16),
    parseInt(s.slice(4, 6), 16),
  ];
};
const lerpColor = (c1: string, c2: string, t: number) => {
  const [r1, g1, b1] = hexToRgb(c1);
  const [r2, g2, b2] = hexToRgb(c2);
  const l = (a: number, b: number) => Math.round(a + (b - a) * t);
  return `rgb(${l(r1, r2)},${l(g1, g2)},${l(b1, b2)})`;
};

const HGradient = ({ from, to }: { from: string; to: string }) => {
  const steps = 24;
  return (
    <View style={[StyleSheet.absoluteFill, styles.gradientRow]}>
      {Array.from({ length: steps }, (_, i) => (
        <View
          key={i}
          style={{ flex: 1, backgroundColor: lerpColor(from, to, i / (steps - 1)) }}
        />
      ))}
    </View>
  );
};

const BalanceCard = ({
  summary,
  onWithdraw,
}: {
  summary: IncomeSummary;
  onWithdraw?: () => void;
}) => {
  const { isDark } = useTheme();
  const { t } = useTranslation();

  const c = useMemo(
    () =>
      isDark
        ? {
            from: '#8CA64E',
            to: '#DBBE55',
            text: '#1E1600',
            sub: 'rgba(30,22,0,0.7)',
            badgeBg: 'rgba(30,22,0,0.12)',
            withdrawBg: '#1E1600',
            withdrawText: '#DBBE55',
            circle: 'rgba(255,255,255,0.10)',
          }
        : {
            from: '#12876F',
            to: '#0A5A48',
            text: '#FFFFFF',
            sub: 'rgba(255,255,255,0.72)',
            badgeBg: 'rgba(255,255,255,0.18)',
            withdrawBg: '#FFFFFF',
            withdrawText: '#0E7C66',
            circle: 'rgba(255,255,255,0.08)',
          },
    [isDark],
  );

  return (
    <View style={styles.card}>
      <HGradient from={c.from} to={c.to} />
      <View style={[styles.circle, styles.circleTop, { backgroundColor: c.circle }]} />
      <View style={[styles.circle, styles.circleBottom, { backgroundColor: c.circle }]} />

      <View style={styles.content}>
        <Text style={[styles.month, { color: c.sub }]}>{summary.month}</Text>
        <Text style={[styles.amount, { color: c.text }]}>{summary.amount}</Text>

        <View style={styles.changeRow}>
          <Text style={[styles.vsText, { color: c.sub }]}>
            {t('income.vsLastMonth')}
          </Text>
          <View style={[styles.badge, { backgroundColor: c.badgeBg }]}>
            <MaterialDesignIcons
              name={summary.changeUp ? 'arrow-up' : 'arrow-down'}
              size={12}
              color={c.text}
            />
            <Text style={[styles.badgeText, { color: c.text }]}>
              {summary.changeLabel}
            </Text>
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.withdrawBtn,
            { backgroundColor: c.withdrawBg },
            pressed && styles.pressed,
          ]}
          onPress={onWithdraw}
        >
          <Text style={[styles.withdrawText, { color: c.withdrawText }]}>
            {t('income.withdraw')}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    borderRadius: 22,
    overflow: 'hidden',
  },
  gradientRow: {
    flexDirection: 'row',
  },
  circle: {
    position: 'absolute',
    borderRadius: 999,
  },
  circleTop: {
    width: 150,
    height: 150,
    top: -50,
    right: -30,
  },
  circleBottom: {
    width: 110,
    height: 110,
    bottom: -50,
    right: 60,
  },
  content: {
    padding: 20,
  },
  month: {
    fontSize: 13,
    fontWeight: '600',
  },
  amount: {
    fontSize: 38,
    fontWeight: '800',
    marginTop: 4,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 8,
  },
  vsText: {
    fontSize: 13,
    fontWeight: '500',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 2,
  },
  withdrawBtn: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 11,
    marginTop: 18,
  },
  withdrawText: {
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.85,
  },
});

export default BalanceCard;
