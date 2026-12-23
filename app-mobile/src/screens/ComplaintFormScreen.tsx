import { StatusBar, StyleSheet, Text, View, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import { User, Mail, Phone, MessageCircleMore, SendHorizontal, LoaderCircle, AlertCircle } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useComplaintFlow } from '../context/ComplaintFlowContext';
import { submitComplaint } from '../services/complaintService';
import { colors } from '../constants/colors';
import { useState, useMemo } from 'react';

function validateForm(form: { fullName: string; phone: string; email: string; details: string }): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!form.fullName || form.fullName.trim().length < 3) errors.fullName = 'يرجى إدخال الاسم واللقب بشكل صحيح.';
  if (!form.phone || !/^(0)(5|6|7)[0-9]{8}$/.test(form.phone.trim())) errors.phone = 'يرجى إدخال رقم هاتف صحيح (10 أرقام).';
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'صيغة البريد الإلكتروني غير صحيحة.';
  if (!form.details || form.details.trim().length < 10) errors.details = 'يرجى كتابة تفاصيل أوضح للشكوى.';
  return errors;
}

export function ComplaintFormScreen() {
  const navigation = useNavigation();
  const { state, updateForm, setSubmitting, setSubmitSuccess, setSubmitError } = useComplaintFlow();
  const [touched, setTouched] = useState<Record<string, boolean>>({
    fullName: false,
    phone: false,
    email: false,
    details: false,
  });
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const errors = useMemo(() => validateForm(state.form), [state.form]);
  const hasErrors = Object.keys(errors).length > 0;
  const isSubmitting = state.status === 'submitting';

  const showError = (key: string) => (submitAttempted || touched[key] ? errors[key] : undefined);

  const handleSubmit = async () => {
    setSubmitAttempted(true);
    if (!state.qrCodeValue) {
      (navigation as any).navigate('newComplaintScan');
      return;
    }
    if (hasErrors) return;

    try {
      setSubmitting();
      const result = await submitComplaint({
        qrCodeValue: state.qrCodeValue,
        form: {
          fullName: state.form.fullName.trim(),
          phone: state.form.phone.trim(),
          email: state.form.email.trim(),
          details: state.form.details.trim(),
        },
      });
      setSubmitSuccess(result.referenceId);
      (navigation as any).navigate('newComplaintSuccess');
    } catch {
      setSubmitError();
    }
  };

  const handleNameChange = (text: string) => {
    updateForm({ fullName: text });
    setTouched((prev: Record<string, boolean>) => ({ ...prev, fullName: false }));
  };

  const handlePhoneChange = (text: string) => {
    updateForm({ phone: text });
    setTouched((prev: Record<string, boolean>) => ({ ...prev, phone: false }));
  };

  const handleEmailChange = (text: string) => {
    updateForm({ email: text });
    setTouched((prev: Record<string, boolean>) => ({ ...prev, email: false }));
  };

  const handleDetailsChange = (text: string) => {
    updateForm({ details: text });
    setTouched((prev: Record<string, boolean>) => ({ ...prev, details: false }));
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.lightestBlue} />

      <View style={styles.header}>
        <User size={24} color={colors.primary} />
        <Text style={styles.headerTitle}>أدخل بياناتك لإرسال شكواك</Text>
      </View>

      {!state.qrCodeValue && (
        <View style={styles.warningCard}>
          <AlertCircle size={18} color={colors.warning} />
          <Text style={styles.warningTitle}>لم يتم التحقق من رمز QR</Text>
          <Text style={styles.warningDesc}>
            يرجى مسح الرمز أولاً قبل إرسال الشكوى.
          </Text>
          <TouchableOpacity
            style={styles.warningButton}
            onPress={() => (navigation as any).navigate('newComplaintScan')}
          >
            <Text style={styles.warningButtonText}>الذهاب لمسح الرمز</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <User size={20} color={colors.primary} />
            <Text style={styles.sectionTitle}>بيانات المواطن</Text>
          </View>

          <TextInput
            style={styles.input}
            value={state.form.fullName}
            onChangeText={handleNameChange}
            placeholder="الاسم واللقب"
            onBlur={() => setTouched((prev: Record<string, boolean>) => ({ ...prev, fullName: true }))}
            autoCapitalize="words"
          />
          {showError('fullName') && <Text style={styles.errorText}>{showError('fullName')}</Text>}

          <TextInput
            style={styles.input}
            value={state.form.phone}
            onChangeText={handlePhoneChange}
            placeholder="رقم الهاتف"
            onBlur={() => setTouched((prev: Record<string, boolean>) => ({ ...prev, phone: true }))}
            keyboardType="phone-pad"
          />
          {showError('phone') && <Text style={styles.errorText}>{showError('phone')}</Text>}

          <TextInput
            style={styles.input}
            value={state.form.email}
            onChangeText={handleEmailChange}
            placeholder="البريد الإلكتروني (اختياري)"
            onBlur={() => setTouched((prev: Record<string, boolean>) => ({ ...prev, email: true }))}
            keyboardType="email-address"
          />
          {showError('email') && <Text style={styles.errorText}>{showError('email')}</Text>}
        </View>

        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <MessageCircleMore size={20} color={colors.primary} />
            <Text style={styles.sectionTitle}>تفاصيل الشكوى</Text>
          </View>

          <TextInput
            style={styles.multilineInput}
            value={state.form.details}
            onChangeText={handleDetailsChange}
            placeholder="اكتب شكواك هنا..."
            onBlur={() => setTouched((prev: Record<string, boolean>) => ({ ...prev, details: true }))}
            multiline
            numberOfLines={6}
          />
          {showError('details') && <Text style={styles.errorText}>{showError('details')}</Text>}
        </View>

        {state.status === 'error' && (
          <View style={styles.errorAlert}>
            <AlertCircle size={20} color={colors.error} />
            <Text style={styles.errorAlertText}>حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          disabled={isSubmitting || hasErrors || !state.qrCodeValue}
        >
          {isSubmitting ? (
            <>
              <LoaderCircle size={24} color={colors.white} style={{ marginRight: 8 }} />
              <Text style={styles.submitButtonText}>جارٍ الإرسال...</Text>
            </>
          ) : (
            <>
              <SendHorizontal size={24} color={colors.white} style={{ marginRight: 8, transform: [{ rotateZ: '180deg' }] }} />
              <Text style={styles.submitButtonText}>إرسال الشكوى</Text>
            </>
          )}
        </TouchableOpacity>

        <Text style={styles.note}>
          سيتم استخدام بياناتك فقط لمعالجة الشكوى والتواصل معك بشأنها.
        </Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginLeft: 8,
  },
  warningCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF9ED',
    borderWidth: 1,
    borderColor: '#F4DDB3',
    borderRadius: 12,
    padding: 12,
    margin: 16,
  },
  warningTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8A5A00',
    marginLeft: 8,
    flex: 1,
  },
  warningDesc: {
    fontSize: 13,
    color: '#8A5A00',
    marginLeft: 8,
    marginTop: 4,
    flex: 1,
  },
  warningButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  warningButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#8A5A00',
    textDecorationLine: 'underline',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 16,
    alignItems: 'center',
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 22,
    padding: 16,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginLeft: 8,
  },
  input: {
    backgroundColor: '#FCFEFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.textDark,
    marginBottom: 12,
    fontFamily: 'system-ui',
  },
  multilineInput: {
    backgroundColor: '#FCFEFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 12,
    fontSize: 16,
    color: colors.textDark,
    textAlignVertical: 'top',
    height: 170,
    marginBottom: 12,
    fontFamily: 'system-ui',
  },
  errorText: {
    fontSize: 12,
    color: colors.error,
    marginBottom: 8,
    marginLeft: 2,
  },
  errorAlert: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF5F5',
    borderWidth: 1,
    borderColor: '#F7D7D7',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
  },
  errorAlertText: {
    fontSize: 14,
    color: colors.error,
    marginLeft: 8,
    flex: 1,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 28,
    paddingVertical: 18,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.36,
    shadowRadius: 28,
    elevation: 8,
    marginBottom: 8,
  },
  submitButtonText: {
    color: colors.white,
    fontSize: 21,
    fontWeight: '900',
    marginLeft: 8,
  },
  note: {
    fontSize: 11,
    color: colors.textMedium,
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 18,
  },
});

