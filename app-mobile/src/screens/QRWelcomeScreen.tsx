import { StatusBar, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { QrCode as QrCodeIcon, ArrowRight } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../constants/colors';

export function QRWelcomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.lightestBlue} />

      <View style={styles.header}>
        <QrCodeIcon size={32} color={colors.primary} />
        <Text style={styles.headerTitle}>مسح رمز QR</Text>
        <Text style={styles.headerSubtitle}>
          وجّه الكاميرا نحو رمز QR لمسحه قبل تقديم الشكوى
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.scannerPlaceholder}>
          <QrCodeIcon size={64} color={colors.textLight} />
          <Text style={styles.scannerText}>اضغط على بدء المسح لتشغيل الكاميرا</Text>
        </View>

        <TouchableOpacity
          style={styles.startButton}
          onPress={() => (navigation as any).navigate('newComplaintScan')}
        >
          <ArrowRight size={20} />
          <Text style={styles.startButtonText}>بدء المسح</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.skipButton}
          onPress={() => (navigation as any).navigate('newComplaintForm')}
        >
          <Text style={styles.skipButtonText}>تخطي المسح والمتابعة (للتجربة)</Text>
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
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  scannerPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0B1F3A',
    borderRadius: 28,
    height: 300,
    marginBottom: 24,
  },
  scannerText: {
    marginTop: 16,
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 28,
    paddingVertical: 16,
    marginBottom: 16,
  },
  startButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  skipButton: {
    alignItems: 'center',
  },
  skipButtonText: {
    fontSize: 14,
    color: colors.primaryLight,
    textDecorationLine: 'underline',
  },
});
