import { StatusBar, StyleSheet, Text, View, ScrollView } from 'react-native';
import { Info as InfoIcon } from 'lucide-react-native';
import { colors } from '../constants/colors';

export function GeneralInformation() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.lightestBlue} />

      <View style={styles.header}>
        <InfoIcon size={32} color={colors.primary} />
        <Text style={styles.headerTitle}>المعلومات العامة</Text>
        <Text style={styles.headerSubtitle}>عن تطبيق سجلك وخدمات الشكاوى</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>عن تطبيق سجلك</Text>
          <Text style={styles.cardText}>
            تطبيق سجلك هو نظام إلكتروني لاستقبال ومتابعة شكاوى المواطنين بطريقة سهلة وشفافة.
            يتيح لك تقديم شكاوىك عبر مسح رمز QR ومتابعة حالتها حتى完成ها.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>كيفية الاستخدام</Text>
          <Text style={styles.cardText}>
            1. امسح رمز QR الخاص بمكتب الشكاوى.\n
            2. أدخل بياناتك الشخصية وتفاصيل الشكوى.\n
            3. أرسل الشكوى واحصل على رقم مرجعي.\n
            4. تتبّع حالة الشكوى باستخدام الرقم المرجعي.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>مدة المعالجة</Text>
          <Text style={styles.cardText}>
            يتم معالجة الشكاوى خلال 48 ساعة من تاريخ الاستلام. يمكنك متابعة progress
            الشكوى عبر التطبيق في أي وقت.
          </Text>
        </View>
      </ScrollView>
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
  scrollContent: {
    padding: 16,
    gap: 16,
    alignItems: 'center',
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 12,
  },
  cardText: {
    fontSize: 14,
    color: colors.textMedium,
    lineHeight: 22,
  },
});
