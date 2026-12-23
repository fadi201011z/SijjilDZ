import { StatusBar, StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { Home as HomeIcon, LoaderCircle, AlertCircle } from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { apiGetComplaintById } from '../services/complaintService';
import { buildTimelineStages } from '../utils/tracking';
import { colors } from '../constants/colors';

export function TrackResultScreen() {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const [complaint, setComplaint] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const found = await apiGetComplaintById(route.params.complaintId);
        if (!cancelled) {
          if (!found) {
            setNotFound(true);
            setComplaint(null);
          } else {
            setComplaint(found);
          }
        }
      } catch {
        if (!cancelled) {
          setNotFound(true);
          setComplaint(null);
        }
      }
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [route.params.complaintId]);

  const stages = complaint ? buildTimelineStages(complaint) : [];

  if (loading) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.lightestBlue} />
        <View style={styles.center}>
          <LoaderCircle size={34} color={colors.primaryDark} />
          <Text style={styles.loadingText}>جارٍ تحميل بيانات الشكوى...</Text>
        </View>
      </View>
    );
  }

  if (notFound || !complaint) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.lightestBlue} />
        <View style={styles.center}>
          <View style={styles.errorIcon}>
            <AlertCircle size={30} color={colors.error} />
          </View>
          <Text style={styles.errorTitle}>لم يتم العثور على الشكوى</Text>
          <Text style={styles.errorDesc}>
            تأكد من رقم الشكوى أو الكود الذي أدخلته، ثم حاول مرة أخرى.
          </Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>العودة إلى البحث</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.lightestBlue} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerCard}>
          <Text style={styles.headerTitle}>متابعة الشكوى رقم #{complaint.id}</Text>
          <Text style={styles.statusBadge}>{getStatusLabel(complaint.status)}</Text>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>تاريخ التقديم</Text>
            <Text style={styles.infoValue}>{new Date(complaint.submittedAt).toLocaleDateString('ar-SA')}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>المدة المتبقية</Text>
            <Text style={styles.infoValue}>{complaint.isOverdue ? 'انتهت المهلة' : '48 ساعة'}</Text>
          </View>
        </View>

        <View style={styles.timelineCard}>
          <Text style={styles.timelineTitle}>مراحل معالجة الشكوى</Text>
          {stages.map((stage: any) => (
            <View key={stage.key} style={styles.stageRow}>
              <View style={[styles.stageMarker, stage.state === 'completed' && styles.stageMarkerCompleted, stage.state === 'current' && styles.stageMarkerCurrent]}>
                {stage.state === 'completed' && <Text style={styles.stageMarkerText}>✓</Text>}
              </View>
              <View style={styles.stageContent}>
                <Text style={[styles.stageLabel, stage.state === 'completed' && styles.stageLabelCompleted, stage.state === 'current' && styles.stageLabelCurrent]}>
                  {stage.label}
                </Text>
                {stage.date && <Text style={styles.stageDate}>{new Date(stage.date).toLocaleString('ar-SA')}</Text>}
              </View>
            </View>
          ))}
        </View>

        <View style={styles.actions}>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 16,
  },
  headerCard: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 6,
  },
  headerTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
  },
  statusBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    color: colors.white,
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  infoItem: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.textMedium,
    textAlign: 'center',
  },
  infoValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.textDark,
    textAlign: 'center',
    marginTop: 4,
  },
  timelineCard: {
    backgroundColor: colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 4,
  },
  timelineTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 12,
  },
  stageRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  stageMarker: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E2ECF8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageMarkerCompleted: {
    backgroundColor: colors.success,
  },
  stageMarkerCurrent: {
    backgroundColor: colors.primary,
  },
  stageMarkerText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  stageContent: {
    flex: 1,
  },
  stageLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 4,
  },
  stageLabelCompleted: {
    color: colors.success,
  },
  stageLabelCurrent: {
    color: colors.primary,
  },
  stageDate: {
    fontSize: 12,
    color: colors.textMedium,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  loadingText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginTop: 12,
  },
  errorIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFF5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.textDark,
    textAlign: 'center',
  },
  errorDesc: {
    fontSize: 14,
    color: colors.textMedium,
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 32,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 14,
    width: '100%',
    marginTop: 20,
  },
  backText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  actions: {
    gap: 12,
    marginTop: 16,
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

import { useEffect, useState } from 'react';

function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    received: 'تم الاستلام',
    under_review: 'قيد الدراسة',
    review_completed: 'تمت الدراسة',
    action_taken: 'تم اتخاذ الإجراءات',
    pending_information: 'بانتظار معلومات',
    rejected: 'مرفوضة',
    completed: 'مكتملة',
  };
  return labels[status] || status;
}
