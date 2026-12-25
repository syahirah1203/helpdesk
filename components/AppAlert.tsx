import React, { useEffect, useState } from 'react';
import { Modal, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from 'react-native-paper';

const PRIMARY = '#D36B34';
const TEXT_COLOR = '#1F2937';
const MUTED = '#6B7280';

interface AlertButton {
  text: string;
  onPress?: () => void;
  style?: 'default' | 'cancel' | 'destructive';
}

interface AlertData {
  title: string;
  message?: string;
  buttons: AlertButton[];
}

let showAlert: (data: AlertData) => void = () => {};

// Alert from react-native does nothing on web, so all screens use this one instead
export const Alert = {
  alert: (title: string, message?: string, buttons?: AlertButton[]) => {
    showAlert({
      title,
      message,
      buttons: buttons && buttons.length > 0 ? buttons : [{ text: 'OK' }],
    });
  },
};

// Placed once in app/_layout.tsx
export default function AppAlert() {
  const [alerts, setAlerts] = useState<AlertData[]>([]);
  const current = alerts[0];

  useEffect(() => {
    showAlert = (data) => setAlerts((prev) => [...prev, data]);
    return () => {
      showAlert = () => {};
    };
  }, []);

  const handlePress = (button: AlertButton) => {
    setAlerts((prev) => prev.slice(1));
    button.onPress?.();
  };

  // Android back button or Esc key
  const handleClose = () => {
    if (!current) return;
    const cancelButton = current.buttons.find((b) => b.style === 'cancel');
    if (cancelButton) {
      handlePress(cancelButton);
    } else if (current.buttons.length === 1) {
      handlePress(current.buttons[0]);
    }
  };

  if (!current) return null;

  return (
    <Modal visible transparent animationType="fade" onRequestClose={handleClose}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>{current.title}</Text>

          {current.message && (
            <ScrollView style={styles.messageContainer}>
              <Text style={styles.message}>{current.message}</Text>
            </ScrollView>
          )}

          <View style={styles.buttonRow}>
            {current.buttons.map((button) => (
              <TouchableOpacity
                key={button.text}
                style={[
                  styles.button,
                  button.style === 'cancel' && styles.cancelButton,
                  button.style === 'destructive' && styles.destructiveButton,
                ]}
                onPress={() => handlePress(button)}
                accessibilityRole="button"
              >
                <Text
                  style={[
                    styles.buttonText,
                    button.style === 'cancel' && styles.cancelButtonText,
                  ]}
                >
                  {button.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    maxHeight: '80%',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginBottom: 12,
  },
  messageContainer: {
    flexGrow: 0,
    flexShrink: 1,
  },
  message: {
    fontSize: 14,
    color: TEXT_COLOR,
    lineHeight: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  button: {
    flex: 1,
    backgroundColor: PRIMARY,
    borderWidth: 1,
    borderColor: PRIMARY,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#fff',
    borderColor: MUTED,
  },
  destructiveButton: {
    backgroundColor: '#EF4444',
    borderColor: '#EF4444',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  cancelButtonText: {
    color: MUTED,
  },
});
