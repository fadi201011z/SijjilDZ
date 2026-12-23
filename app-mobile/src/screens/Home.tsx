import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Pencil, Search, FileText, Info } from 'lucide-react-native';
import { colors } from '../constants/colors';

const actions = [
  {
    label: 'تقديم شكوى جديدة',
    route: 'newComplaint',
    icon: Pencil,
  },
  {
    label: 'متابعة الشكوى',
    route: 'trackComplaint',
    icon: Search,
  },
  {
    label: 'الاطلاع على الردود',
    route: 'responses',
    icon: FileText,
  },
  {
    label: 'معلومات عامة',
    route: 'generalInformation',
    icon: Info,
  },
] as const;

export function Home() {
  const navigation = useNavigation<any>();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.topBar}>
        <Text style={styles.brandTitle}>سجلك</Text>
      </View>

      <View style={styles.heroCard}>
        <Text style={styles.heroHeadline}>من أجل إدارة</Text>
        <Text style={styles.heroHeadline}>أكثر استجابة وشفافية</Text>
        <Text style={styles.heroSubtitle}>شكايتك تتابعها بسهولة وشفافية.</Text>
      </View>

      <View style={styles.actions}>
        {actions.map((action) => {
          const IconComponent = action.icon;
          return (
            <TouchableOpacity
              key={action.route}
              style={styles.actionCard}
              activeOpacity={0.85}
              onPress={() => navigation.navigate(action.route)}
            >
              <View style={styles.iconBox}>
                <IconComponent size={22} color={colors.primary} />
              </View>
              <Text style={styles.actionTitle}>{action.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F7FF',
  },
  content: {
    paddingBottom: 32,
  },
  topBar: {
    paddingTop: 16,
    paddingBottom: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2ECF8',
  },
  brandTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#063B80',
  },
  heroCard: {
    margin: 16,
    padding: 20,
    borderRadius: 24,
    backgroundColor: '#E4F0FF',
    alignItems: 'flex-end',
  },
  heroHeadline: {
    fontSize: 24,
    fontWeight: '800',
    color: '#063B80',
    lineHeight: 34,
    textAlign: 'right',
  },
  heroSubtitle: {
    fontSize: 13,
    color: '#3B6699',
    marginTop: 8,
    textAlign: 'right',
  },
  actions: {
    paddingHorizontal: 16,
    gap: 12,
  },
  actionCard: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE8F7',
    padding: 16,
    shadowColor: '#0756AD',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EAF2FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  actionTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#063B80',
    textAlign: 'right',
  },
});
