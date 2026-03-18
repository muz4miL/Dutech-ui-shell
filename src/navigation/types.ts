/**
 * Navigation type definitions.
 *
 * HomeStack — screens accessible within the "Home" tab (Dashboard + Assessment).
 * RootTabParamList — the four primary bottom tabs.
 */
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';

// ── Stack inside the Home tab ────────────────────────────────────────────────
export type HomeStackParamList = {
  Dashboard: undefined;
  Assessment: undefined;
};

// ── Root bottom-tab navigator ────────────────────────────────────────────────
export type RootTabParamList = {
  Home: undefined;
  Community: undefined;
  Messages: undefined;
  Profile: undefined;
};

// ── Typed screen prop helpers ────────────────────────────────────────────────
export type DashboardScreenProps = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, 'Dashboard'>,
  BottomTabScreenProps<RootTabParamList>
>;

export type AssessmentScreenProps = NativeStackScreenProps<
  HomeStackParamList,
  'Assessment'
>;
