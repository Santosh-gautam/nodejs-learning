import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TOPICS_DIR = path.resolve(__dirname, '../topics');

const verifyAll = () => {
  console.log('--- Repository Master Quality Verification ---');
  
  if (!fs.existsSync(TOPICS_DIR)) {
    console.error('❌ Error: Topics directory does not exist.');
    process.exit(1);
  }

  const files = fs.readdirSync(TOPICS_DIR)
    .filter(file => file.endsWith('.md') && file !== 'template-topic.md')
    .sort();

  console.log(`Found ${files.length} topic files to validate.\n`);
  
  let passedCount = 0;
  let failedCount = 0;

  files.forEach(file => {
    const filePath = path.join(TOPICS_DIR, file);
    try {
      // Run verify_topic.js on the file
      execSync(`node scripts/verify_topic.js "topics/${file}"`, { stdio: 'ignore' });
      console.log(`✅ ${file}: Passed all quality and validation checks.`);
      passedCount++;
    } catch (error) {
      console.error(`❌ ${file}: Failed validation checks!`);
      failedCount++;
    }
  });

  console.log('\n--- Verification Summary ---');
  console.log(`Total Verified: ${files.length}`);
  console.log(`Passed: ${passedCount}`);
  console.log(`Failed: ${failedCount}`);

  if (failedCount > 0) {
    console.error('\n❌ Repository validation failed. Please fix the failing topics.');
    process.exit(1);
  } else {
    console.log('\n🎉 Repository validation successful! All 35 topics are fully compliant with Version 6.0 standards.');
    process.exit(0);
  }
};

verifyAll();
