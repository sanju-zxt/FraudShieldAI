import React, { useState } from 'react';
import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  View,
  FlatList,
  Alert,
  ActivityIndicator,
  StatusBar,
} from 'react-native';

export default function App() {
  const [message, setMessage] = useState('');
  const [result, setResult] = useState('');
  const [score, setScore] = useState(0);
  const [type, setType] = useState('');
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [autoScan, setAutoScan] = useState(false);
  const [scanTime, setScanTime] = useState(0);

  const detectFraud = () => {
    if (!message.trim()) {
      Alert.alert('Error', 'Enter a message first');
      return;
    }

    setLoading(true);
    const start = Date.now();

    setTimeout(() => {
      const lower = message.toLowerCase();
      let riskScore = 0;
      let explanation: string[] = [];

      if (lower.includes('otp')) {
        riskScore += 30;
        explanation.push('Sensitive OTP request detected');
      }
      if (lower.includes('bank') || lower.includes('account')) {
        riskScore += 25;
        explanation.push('Bank-related content found');
      }
      if (lower.includes('urgent')) {
        riskScore += 20;
        explanation.push('Urgency pressure detected');
      }
      if (lower.includes('win') || lower.includes('lottery')) {
        riskScore += 25;
        explanation.push('Lottery scam pattern detected');
      }
      if (lower.includes('click') || lower.includes('link')) {
        riskScore += 20;
        explanation.push('Suspicious link behavior');
      }

      let finalResult = '';
      if (riskScore >= 60) {
        finalResult = '🚨 HIGH RISK';
        Alert.alert('⚠️ Fraud Alert', 'Dangerous message detected!');
      } else if (riskScore >= 30) {
        finalResult = '⚠️ Suspicious';
      } else {
        finalResult = '✅ Safe';
      }

      setResult(finalResult);
      setScore(riskScore);
      setType(
        explanation.length > 0
          ? explanation.join(' • ')
          : 'No suspicious patterns detected'
      );

      setScanTime(Date.now() - start);

      setHistory([
        {
          id: Date.now().toString(),
          text: message,
          result: finalResult,
          score: riskScore,
        },
        ...history,
      ]);

      setLoading(false);
    }, 1000);
  };

  const simulateSMS = () => {
    const fake =
      'URGENT: Your bank account is blocked! Click link and enter OTP immediately.';
    setMessage(fake);
    Alert.alert('📩 Incoming SMS', 'Suspicious message detected');

    if (autoScan) detectFraud();
  };

  const fraudCount = history.filter(h => h.score >= 60).length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <Text style={styles.title}>🛡️ Fraud Shield AI</Text>
      <Text style={styles.subtitle}>
        Real-time Digital Fraud Protection System
      </Text>

      {/* SECURITY SCORE */}
      <Text style={styles.securityScore}>
        Security Score: {100 - score}/100
      </Text>

      {/* FRAUD COUNTER */}
      <Text style={styles.counter}>
        ⚠️ Threats Detected: {fraudCount}
      </Text>

      {/* STATUS */}
      <View style={styles.statusRow}>
        <View style={styles.dot} />
        <Text style={styles.status}>System Monitoring Active</Text>
      </View>

      {/* AUTO SCAN */}
      <TouchableOpacity
        style={[
          styles.toggle,
          { backgroundColor: autoScan ? '#22c55e' : '#64748b' },
        ]}
        onPress={() => setAutoScan(!autoScan)}
      >
        <Text style={styles.toggleText}>
          {autoScan ? 'Auto Scan ON' : 'Auto Scan OFF'}
        </Text>
      </TouchableOpacity>

      {/* SIMULATE SMS */}
      <TouchableOpacity style={styles.demoBtn} onPress={simulateSMS}>
        <Text style={styles.demoText}>📩 Simulate Incoming SMS</Text>
      </TouchableOpacity>

      {/* QUICK TEST */}
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.quickBtn}
          onPress={() => setMessage('Win ₹10,00,000 lottery now! Click link')}
        >
          <Text style={styles.quickText}>Lottery</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.quickBtn}
          onPress={() => setMessage('Your OTP is 123456. Do not share.')}
        >
          <Text style={styles.quickText}>OTP</Text>
        </TouchableOpacity>
      </View>

      {/* INPUT */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Message Scanner</Text>

        <TextInput
          style={styles.input}
          placeholder="Paste suspicious message..."
          placeholderTextColor="#94a3b8"
          value={message}
          onChangeText={setMessage}
          multiline
        />

        <TouchableOpacity style={styles.button} onPress={detectFraud}>
          <Text style={styles.btnText}>Analyze</Text>
        </TouchableOpacity>
      </View>

      {/* LOADING */}
      {loading && (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#38bdf8" />
          <Text style={styles.loadingText}>Scanning with AI...</Text>
        </View>
      )}

      {/* RESULT */}
      {result !== '' && !loading && (
        <View style={styles.resultCard}>
          <Text style={styles.sectionTitle}>Analysis Result</Text>

          <Text style={styles.result}>{result}</Text>

          <Text style={styles.label}>Risk Score: {score}%</Text>

          {/* RISK BAR */}
          <View style={styles.barBg}>
            <View
              style={[
                styles.barFill,
                {
                  width: `${score}%`,
                  backgroundColor:
                    score > 60 ? '#ef4444' : score > 30 ? '#facc15' : '#22c55e',
                },
              ]}
            />
          </View>

          <Text style={styles.label}>AI Explanation</Text>
          <Text style={styles.type}>{type}</Text>

          <Text style={styles.label}>Recommendation</Text>
          <Text style={styles.recommend}>
            {score > 60
              ? 'Block sender immediately.'
              : score > 30
              ? 'Verify before action.'
              : 'Safe message.'}
          </Text>

          <Text style={styles.time}>
            Scan completed in {scanTime} ms
          </Text>

          {/* LAST SCAN */}
          <Text style={styles.lastScan}>
            Last scanned message classified as {result}
          </Text>
        </View>
      )}

      {/* HISTORY */}
      <Text style={styles.historyTitle}>Scan History</Text>

      {history.length === 0 && (
        <Text style={styles.empty}>
          No scans yet. Start analyzing messages.
        </Text>
      )}

      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.historyItem}>
            <Text style={styles.historyText}>{item.text}</Text>
            <Text style={styles.historyResult}>
              {item.result} ({item.score}%)
            </Text>
          </View>
        )}
      />

      {/* DISCLAIMER */}
      <Text style={styles.disclaimer}>
        *AI-based detection simulation for demonstration purposes*
      </Text>

      {/* FOOTER */}
      <Text style={styles.footer}>
        Developed for SkyForger Technologies 🚀
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#020617' },

  title: { fontSize: 26, color: '#38bdf8', textAlign: 'center', fontWeight: 'bold' },
  subtitle: { textAlign: 'center', color: '#94a3b8' },

  securityScore: { textAlign: 'center', color: '#38bdf8', fontSize: 12 },
  counter: { textAlign: 'center', color: '#ef4444' },

  statusRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  status: { color: '#22c55e' },
  dot: { width: 8, height: 8, backgroundColor: '#22c55e', borderRadius: 5, marginRight: 5 },

  toggle: { padding: 10, borderRadius: 8, marginVertical: 10, alignItems: 'center' },
  toggleText: { color: '#020617', fontWeight: 'bold' },

  demoBtn: { backgroundColor: '#facc15', padding: 10, borderRadius: 8, alignItems: 'center' },
  demoText: { fontWeight: 'bold' },

  row: { flexDirection: 'row', marginVertical: 10 },
  quickBtn: { flex: 1, backgroundColor: '#334155', padding: 8, margin: 5, borderRadius: 6 },
  quickText: { color: '#fff', textAlign: 'center' },

  card: { backgroundColor: '#0f172a', padding: 15, borderRadius: 12 },

  sectionTitle: { color: '#38bdf8', fontWeight: 'bold' },
  input: { color: '#fff', minHeight: 80 },

  button: { backgroundColor: '#38bdf8', padding: 10, marginTop: 10, borderRadius: 8 },
  btnText: { textAlign: 'center', fontWeight: 'bold', color: '#020617' },

  loadingBox: { alignItems: 'center', marginTop: 10 },
  loadingText: { color: '#94a3b8' },

  resultCard: { marginTop: 15, backgroundColor: '#0f172a', padding: 12, borderRadius: 10 },
  result: { color: '#facc15', fontSize: 18, fontWeight: 'bold' },

  label: { color: '#94a3b8', marginTop: 5 },
  type: { color: '#cbd5f5' },
  recommend: { color: '#22c55e' },
  time: { color: '#64748b', fontSize: 11 },

  barBg: { height: 8, backgroundColor: '#1e293b', borderRadius: 10, marginTop: 5 },
  barFill: { height: 8, borderRadius: 10 },

  historyTitle: { color: '#38bdf8', marginTop: 10 },
  historyItem: { backgroundColor: '#1e293b', padding: 10, marginTop: 10, borderRadius: 8 },
  historyText: { color: '#fff' },
  historyResult: { color: '#22c55e' },

  empty: { textAlign: 'center', color: '#64748b' },

  lastScan: { textAlign: 'center', color: '#64748b', fontSize: 11 },

  disclaimer: { textAlign: 'center', color: '#334155', fontSize: 10, marginTop: 5 },

  footer: { textAlign: 'center', color: '#475569', marginTop: 5, fontSize: 10 },
});