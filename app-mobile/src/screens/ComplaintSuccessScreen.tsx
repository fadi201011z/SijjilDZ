import { StatusBar, StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { CheckCircle2, Home as HomeIcon } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useComplaintFlow } from '../context/ComplaintFlowContext';
import { colors } from '../constants/colors';

export function ComplaintSuccessScreen() {
  const navigation = useNavigation();
  const { state } = useComplaintFlow();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.lightestBlue} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.successCard}>
          <View style={styles.successIcon}>
            <CheckCircle2 size={48} color="#86EFAC" />
          </View>
          <Text style={styles.successTitle}>تم إرسال شكواك بنجاح</Text>
          <Text style={styles.referenceLabel}>رقم المرجعية:</Text>
          <Text style={styles.referenceId}>{state.referenceId}</Text>
          <Text style={styles.statusBadge}>تم الاستلام</Text>
          <Text style={styles.note}>
            احفظ هذا الرقم لمتابعة حالة الشكوى لاحقاً.
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.trackButton}
            onPress={() => (navigation as any).navigate('trackComplaint')}
          >
            <Text style={styles.trackButtonText}>متابعة الشكوى</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => (navigation as any).navigate('home')}
          >
            <HomeIcon size={20} color={colors.primary} />
            <Text style={styles.homeButtonText}>العودة إلى الرئيسية</Text>
          </TouchableOpacity>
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
  scrollContent: {
    padding: 24,
    gap: 24,
    alignItems: 'center',
  },
  successCard: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  successIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#ECF9F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.textDark,
    textAlign: 'center',
  },
  referenceLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.textMedium,
    marginTop: 12,
  },
  referenceId: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.primary,
    fontFamily: 'monospace',
    marginBottom: 8,
  },
  statusBadge: {
    backgroundColor: '#E8F7EE',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    color: '#1E7A3C',
    fontSize: 14,
    fontWeight: 'bold',
  },
  note: {
    fontSize: 13,
    color: colors.textMedium,
    textAlign: 'center',
    marginTop: 8,
  },
  actions: {
    gap: 12,
    width: '100%',
  },
  trackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 14,
    width: '100%',
  },
  trackButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  homeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingVertical: 14,
    width: '100%',
  },
  homeButtonText: {
    color: colors.primaryDark,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
