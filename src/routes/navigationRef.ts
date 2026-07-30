import { createNavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from '../models/navigator';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();
