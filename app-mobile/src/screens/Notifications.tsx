import { StatusBar, StyleSheet, Text, View, TouchableOpacity, FlatList } from 'react-native';
import { Bell as BellIcon, Clock } from 'lucide-react-native';
import { colors } from '../constants/colors';

export function Notifications() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.lightestBlue} />

      <View style={styles.header}>
        <BellIcon size={32} color={colors.primary} />
        <Text style={styles.headerTitle}>الإشعارات</Text>
        <Text style={styles.headerSubtitle}>إدارة تحديثات الشكاوى والتنبيهات</Text>
      </View>

      <View style={styles.empty}>
        <Clock size={48} color={colors.textLight} />
        <Text style={styles.emptyTitle}>لا توجد إشعارات حالياً</Text>
        <Text style={styles.emptyDesc}>
          عندما يتم تحديث حالة شكواك، ستظهر هنا تنبيهات فورية.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.textDark,
    marginTop: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.textMedium,
    textAlign: 'center',
    marginTop: 4,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textDark,
    marginTop: 16,
  },
  emptyDesc: {
    fontSize: 14,
    color: colors.textMedium,
    textAlign: 'center',
    marginTop: 8,
  },
});
