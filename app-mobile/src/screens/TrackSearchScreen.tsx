import { StatusBar, StyleSheet, Text, View, TouchableOpacity, TextInput, Alert } from 'react-native';
import { ClipboardList as ClipboardIcon, AlertCircle } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { apiGetComplaintById } from '../services/complaintService';
import { colors } from '../constants/colors';
import { useState } from 'react';

export function TrackSearchScreen() {
  const navigation = useNavigation();
  const [code, setCode] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const COMPLAINT_ID_RE = /^[A-Z0-9]{5}$/;

  const handleSearch = async () => {
    const normalized = code.trim().replace(/\s+/g, '').replace(/^#/, '').toUpperCase();
    setNotFound(false);

    if (!normalized) {
      setError('يرجى إدخال رقم الشكوى');
      return;
    }
    if (!COMPLAINT_ID_RE.test(normalized)) {
      setError('رمز الشكوى يجب أن يكون 5 أحرف أو أرقام إنجليزية (مثال: X7K2M).');
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const complaint = await apiGetComplaintById(normalized);
      if (complaint) {
        (navigation as any).navigate('trackComplaintResult', { complaintId: complaint.id });
      } else {
        setNotFound(true);
        setError('لم يتم العثور على شكوى بهذا الرقم.');
      }
    } catch {
      setNotFound(true);
      setError('تعذر الاتصال بالخادم، يرجى المحاولة لاحقاً.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.lightestBlue} />

      <View style={styles.header}>
        <ClipboardIcon size={24} color={colors.primary} />
        <Text style={styles.headerTitle}>متابعة شكواك</Text>
        <Text style={styles.headerSubtitle}>
          أدخل رقم الشكوى أو الكود الخاص بها لمعرفة آخر المستجدات.
        </Text>
      </View>

      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          value={code}
          onChangeText={(v) => {
            setCode(v);
            if (error) setError(null);
            if (notFound) setNotFound(false);
          }}
          placeholder="رقم الشكوى أو الكود"
          autoCapitalize="characters"
        />
        {error && (
          <View style={styles.errorAlert}>
            <AlertCircle size={20} color={colors.error} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}
        {notFound && (
          <TouchableOpacity style={styles.retryButton} onPress={() => {
            setCode('');
            setError(null);
            setNotFound(false);
          }}>
            <Text style={styles.retryText}>إعادة المحاولة</Text>
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity
        style={styles.searchButton}
        onPress={handleSearch}
        disabled={loading}
      >
        {loading ? (
          <Text style={styles.searchButtonText}>جارٍ البحث...</Text>
        ) : (
          <Text style={styles.searchButtonText}>متابعة الشكوى</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.hint}>
        يمكنك إدخال رقم الشكوى كما يظهر لك بعد الإرسال.
      </Text>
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
    fontSize: 24,
    fontWeight: '900',
    color: colors.primaryDark,
    marginTop: 8,
  },
  headerSubtitle: {
    fontSize: 15,
    color: colors.textMedium,
    textAlign: 'center',
    marginTop: 4,
  },
  formContainer: {
    padding: 16,
    gap: 16,
  },
  input: {
    backgroundColor: '#FCFEFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 16,
    fontSize: 16,
    color: colors.textDark,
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
  errorText: {
    fontSize: 14,
    color: colors.error,
    marginLeft: 8,
    flex: 1,
  },
  retryButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  retryText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 28,
    paddingVertical: 16,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 24,
    elevation: 6,
    marginTop: 20,
  },
  searchButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  hint: {
    fontSize: 12,
    color: colors.textMedium,
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 18,
  },
});
