import { StatusBar, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Camera } from 'expo-camera';
import { useState } from 'react';
import { RefreshCw, SwitchCamera } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useComplaintFlow } from '../context/ComplaintFlowContext';
import { colors } from '../constants/colors';

export function QRScanScreen() {
  const navigation = useNavigation();
  const { setQrCode } = useComplaintFlow();
  const [permissions, setPermissions] = useState<any>(null);
  const [type, setType] = useState<'back' | 'front'>('back');
  const [scanned, setScanned] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleScan = (data: string) => {
    setScanned(data);
    setQrCode(data);
    setTimeout(() => {
      (navigation as any).navigate('newComplaintForm');
    }, 900);
  };

  const handleRetry = () => {
    setError(null);
    setScanned(null);
  };

  const handleBack = () => {
    (navigation as any).navigate('newComplaint');
  };

  const handleSkip = () => {
    (navigation as any).navigate('newComplaintForm');
  };

  if (!permissions) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.lightestBlue} />
        <View style={styles.center}>
          <Text style={styles.loadingText}>جارٍ طلب إذن الكاميرا...</Text>
        </View>
      </View>
    );
  }

  if (!permissions.camera) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.lightestBlue} />
        <View style={styles.center}>
          <Text style={styles.errorText}>
            تم رفض إذن الكاميرا. يرجى السماح بالوصول إلى الكاميرا من إعدادات الجهاز.
          </Text>
          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryText}>إعادة المحاولة</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#0B1F3A" translucent />

      <View style={styles.scannerContainer}>
        {/* @ts-ignore - Camera component type compatibility */}
        <Camera
          style={styles.camera}
          type={type === 'back' ? 'back' : 'front'}
          onBarCodeScanned={({ data }: { data: string }) => handleScan(data)}
        />
        <View style={styles.overlay} />
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.toggleButton}
          onPress={() => setType(type === 'back' ? 'front' : 'back')}
        >
          <SwitchCamera size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {scanned && (
        <View style={styles.successOverlay}>
          <View style={styles.successContent}>
            <Text style={styles.successTitle}>تم مسح الرمز بنجاح</Text>
            <Text style={styles.successDesc}>
              جارٍ الانتقال إلى نموذج الشكوى...
            </Text>
          </View>
        </View>
      )}

      <TouchableOpacity style={styles.backButton} onPress={handleBack}>
        <Text style={styles.backText}>رجوع</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>تخطي المسح والمتابعة (للتجربة)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 31, 58, 0.4)',
  },
  controls: {
    position: 'absolute',
    bottom: 60,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 28,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  successOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(6, 59, 128, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  successContent: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
  },
  successTitle: {
    color: '#86EFAC',
    fontSize: 20,
    fontWeight: 'bold',
  },
  successDesc: {
    color: '#DCEAFF',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 20,
  },
  backText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  skipButton: {
    position: 'absolute',
    bottom: 120,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  skipText: {
    color: colors.primaryLight,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  loadingText: {
    fontSize: 16,
    color: colors.textDark,
  },
  errorText: {
    fontSize: 14,
    color: colors.error,
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  retryText: {
    color: colors.white,
    fontWeight: 'bold',
  },
});
