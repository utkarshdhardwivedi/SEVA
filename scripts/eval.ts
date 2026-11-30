import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { checkScam, type SupportedLanguage } from '../shared/src/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface EvalMessage {
  id: string;
  lang: string;
  label: 'scam' | 'suspicious' | 'safe';
  text: string;
}

function runEvaluation() {
  const filePath = path.resolve(__dirname, '../data/eval/messages.json');
  if (!fs.existsSync(filePath)) {
    console.error('Eval messages file not found:', filePath);
    process.exit(1);
  }

  const raw = fs.readFileSync(filePath, 'utf-8');
  const messages: EvalMessage[] = JSON.parse(raw);

  console.log(`\n======================================================`);
  console.log(`          SEVA SCAM ENGINE EVALUATION REPORT          `);
  console.log(`======================================================\n`);
  console.log(`Dataset: ${messages.length} messages across English, Hindi, Marathi, Hinglish.\n`);

  let totalCorrect = 0;
  let scamCount = 0;
  let scamDetected = 0;
  let safeCount = 0;
  let falseAlarms = 0;

  const perLang: Record<string, { total: number; correct: number }> = {};
  const confusion = {
    scam_as_scam: 0,
    scam_as_caution: 0,
    scam_as_safe: 0,
    suspicious_as_scam: 0,
    suspicious_as_caution: 0,
    suspicious_as_safe: 0,
    safe_as_safe: 0,
    safe_as_caution: 0,
    safe_as_scam: 0,
  };

  const misclassifications: Array<{ id: string; text: string; expected: string; got: string }> = [];

  for (const m of messages) {
    const langKey: SupportedLanguage = m.lang === 'mr' ? 'mr' : m.lang === 'hi' ? 'hi' : 'en';
    const result = checkScam(m.text, langKey);

    const actual = result.verdict === 'caution' ? 'suspicious' : result.verdict;
    const expected = m.label;

    if (!perLang[m.lang]) {
      perLang[m.lang] = { total: 0, correct: 0 };
    }
    perLang[m.lang].total++;

    if (expected === 'scam') {
      scamCount++;
      if (result.verdict === 'scam' || result.verdict === 'caution') {
        scamDetected++;
      }
      if (result.verdict === 'scam') confusion.scam_as_scam++;
      else if (result.verdict === 'caution') confusion.scam_as_caution++;
      else confusion.scam_as_safe++;
    } else if (expected === 'suspicious') {
      if (result.verdict === 'scam') confusion.suspicious_as_scam++;
      else if (result.verdict === 'caution') confusion.suspicious_as_caution++;
      else confusion.suspicious_as_safe++;
    } else if (expected === 'safe') {
      safeCount++;
      if (result.verdict === 'scam') {
        falseAlarms++;
        confusion.safe_as_scam++;
      } else if (result.verdict === 'caution') {
        confusion.safe_as_caution++;
      } else {
        confusion.safe_as_safe++;
      }
    }

    // Exact match or safe-by-design caution for suspicious
    const isCorrect = actual === expected;
    if (isCorrect) {
      totalCorrect++;
      perLang[m.lang].correct++;
    } else {
      misclassifications.push({
        id: m.id,
        text: m.text,
        expected,
        got: actual,
      });
    }
  }

  const accuracy = ((totalCorrect / messages.length) * 100).toFixed(1);
  const scamRecall = ((scamDetected / scamCount) * 100).toFixed(1);
  const falseAlarmRate = ((falseAlarms / safeCount) * 100).toFixed(1);

  console.log(`Overall Accuracy    : ${accuracy}% (${totalCorrect}/${messages.length})`);
  console.log(`Scam Recall         : ${scamRecall}% (Scams stopped without fail)`);
  console.log(`False Alarm on Safe : ${falseAlarmRate}%\n`);

  console.log('--- Performance Per Language ---');
  for (const [l, stats] of Object.entries(perLang)) {
    const pct = ((stats.correct / stats.total) * 100).toFixed(1);
    console.log(`  ${l.padEnd(10)}: ${pct}% (${stats.correct}/${stats.total})`);
  }

  console.log('\n--- Confusion Matrix ---');
  console.log(`  Expected SCAM       -> Scam: ${confusion.scam_as_scam}, Caution: ${confusion.scam_as_caution}, Safe: ${confusion.scam_as_safe}`);
  console.log(`  Expected SUSPICIOUS -> Scam: ${confusion.suspicious_as_scam}, Caution: ${confusion.suspicious_as_caution}, Safe: ${confusion.suspicious_as_safe}`);
  console.log(`  Expected SAFE       -> Safe: ${confusion.safe_as_safe}, Caution: ${confusion.safe_as_caution}, Scam: ${confusion.safe_as_scam}`);

  if (misclassifications.length > 0) {
    console.log(`\n--- Mismatches (${misclassifications.length}) ---`);
    for (const item of misclassifications) {
      console.log(`  [${item.id}] Expected: ${item.expected} | Got: ${item.got}`);
      console.log(`       "${item.text}"`);
    }
  }

  console.log(`\n======================================================\n`);

  // Fail if scam recall is below 90% or false alarms on safe > 10%
  if (parseFloat(scamRecall) < 90 || parseFloat(falseAlarmRate) > 10) {
    console.error('Threshold failure: Scam recall must be >= 90% and False alarms <= 10%');
    process.exit(1);
  }
}

runEvaluation();
