import { StatusBar, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  Settings as SettingsIcon,
  HelpCircle,
  Info,
  LogOut,
  Bell as BellIcon,
} from 'lucide-react-native';
import { colors } from '../constants/colors';

export function Settings() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.lightestBlue} />

      <View style={styles.header}>
        <SettingsIcon size={32} color={colors.primary} />
        <Text style={styles.headerTitle}>الإعدادات</Text>
        <Text style={styles.headerSubtitle}>إعدادات التطبيق والمعلومات العامة</Text>
      </View>

      <View style={styles.list}>
        <TouchableOpacity
          style={styles.listItem}
          onPress={() => (navigation as any).navigate('generalInformation')}
        >
          <Info size={20} color={colors.primary} />
          <Text style={styles.listItemTitle}>المعلومات العامة</Text>
          <Text style={styles.listItemDesc}>عن تطبيق سجلك وخدمات الشكاوى</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.listItem}
          onPress={() => (navigation as any).navigate('help')}
        >
          <HelpCircle size={20} color={colors.primary} />
          <Text style={styles.listItemTitle}>المساعدة والدعم</Text>
          <Text style={styles.listItemDesc}>أسئلة شائعة وطرق التواصل</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.listItem}
          onPress={() => (navigation as any).navigate('notifications')}
        >
          <BellIcon size={20} color={colors.primary} />
          <Text style={styles.listItemTitle}>الإشعارات</Text>
          <Text style={styles.listItemDesc}>إدارة تحديثات الشكاوى والتنبيهات</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.listItem}>
          <LogOut size={20} color={colors.primary} />
          <Text style={styles.listItemTitle}>تسجيل الخروج</Text>
          <Text style={styles.listItemDesc}>تسجيل الخروج من بوابة الإدارة</Text>
        </TouchableOpacity>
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
  list: {
    padding: 16,
    gap: 8,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  listItemTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.textDark,
    marginLeft: 12,
    flex: 1,
  },
  listItemDesc: {
    fontSize: 12,
    color: colors.textMedium,
    marginLeft: 12,
    flex: 1,
  },
});
