import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { checkScam, type SupportedLanguage } from './index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface EvalMessage {
  id: string;
  lang: string;
  label: 'scam' | 'suspicious' | 'safe';
  text: string;
}

describe('Evaluation on Labelled Dataset (data/eval/messages.json)', () => {
  it('achieves >= 90% scam recall and <= 10% false alarm rate', () => {
    const filePath = path.resolve(__dirname, '../../data/eval/messages.json');
    expect(fs.existsSync(filePath)).toBe(true);

    const raw = fs.readFileSync(filePath, 'utf-8');
    const messages: EvalMessage[] = JSON.parse(raw);
    expect(messages.length).toBeGreaterThanOrEqual(12);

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

      if (actual === expected) {
        totalCorrect++;
        perLang[m.lang].correct++;
      }
    }

    const accuracy = (totalCorrect / messages.length) * 100;
    const scamRecall = (scamDetected / scamCount) * 100;
    const falseAlarmRate = (falseAlarms / safeCount) * 100;

    console.log(`\n======================================================`);
    console.log(`           SEVA EVALUATION BENCHMARK RESULTS          `);
    console.log(`======================================================`);
    console.log(`Messages Tested : ${messages.length}`);
    console.log(`Accuracy        : ${accuracy.toFixed(1)}%`);
    console.log(`Scam Recall     : ${scamRecall.toFixed(1)}% (Target >= 90%)`);
    console.log(`False Alarm Rate: ${falseAlarmRate.toFixed(1)}% (Target <= 10%)`);
    console.log(`\nPer Language Accuracy:`);
    for (const [l, stats] of Object.entries(perLang)) {
      console.log(`  - ${l.padEnd(8)}: ${((stats.correct / stats.total) * 100).toFixed(1)}% (${stats.correct}/${stats.total})`);
    }
    console.log(`\nConfusion Matrix:`);
    console.log(`  SCAM       -> Scam: ${confusion.scam_as_scam}, Caution: ${confusion.scam_as_caution}, Safe: ${confusion.scam_as_safe}`);
    console.log(`  SUSPICIOUS -> Caution: ${confusion.suspicious_as_caution}, Scam: ${confusion.suspicious_as_scam}, Safe: ${confusion.suspicious_as_safe}`);
    console.log(`  SAFE       -> Safe: ${confusion.safe_as_safe}, Caution: ${confusion.safe_as_caution}, Scam: ${confusion.safe_as_scam}`);
    console.log(`======================================================\n`);

    expect(scamRecall).toBeGreaterThanOrEqual(90);
    expect(falseAlarmRate).toBeLessThanOrEqual(10);
  });
});
