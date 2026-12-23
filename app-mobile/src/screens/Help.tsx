import { StatusBar, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { HelpCircle as HelpIcon, Mail, Phone } from 'lucide-react-native';
import { colors } from '../constants/colors';

export function Help() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.lightestBlue} />

      <View style={styles.header}>
        <HelpIcon size={32} color={colors.primary} />
        <Text style={styles.headerTitle}>المساعدة والدعم</Text>
        <Text style={styles.headerSubtitle}>أسئلة شائعة وطرق التواصل</Text>
      </View>

      <View style={styles.list}>
        <TouchableOpacity style={styles.listItem}>
          <HelpIcon size={20} color={colors.primary} />
          <Text style={styles.listItemTitle}>كيفية تقديم شكوى</Text>
          <Text style={styles.listItemDesc}>
            امسح رمز QR، أدخل بياناتك، وصف مشكلتك، وأرسل الشكوى.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.listItem}>
          <Mail size={20} color={colors.primary} />
          <Text style={styles.listItemTitle}>البريد الإلكتروني للدعم</Text>
          <Text style={styles.listItemDesc}>support@sajjalek.test</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.listItem}>
          <Phone size={20} color={colors.primary} />
          <Text style={styles.listItemTitle}>رقم خدمة العملاء</Text>
          <Text style={styles.listItemDesc}>1234567890</Text>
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
