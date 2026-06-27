import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.resolve(__dirname, '..');
const TOPICS_DIR = path.join(ROOT_DIR, 'topics');

const runAudit = () => {
  console.log('--- Repository Link and File Audit ---');
  let issues = 0;

  // 1. Check folder existence
  const requiredFolders = [
    'topics', 'examples', 'projects', 'cheatsheets', 'interview', 'quizzes', 'scripts', 'translations', 'assets'
  ];

  requiredFolders.forEach(folder => {
    const folderPath = path.join(ROOT_DIR, folder);
    if (!fs.existsSync(folderPath)) {
      console.error(`❌ Missing Folder: /${folder}`);
      issues++;
    } else {
      console.log(`✅ Folder exists: /${folder}`);
    }
  });

  // 2. Validate README references
  const readmePath = path.join(ROOT_DIR, 'README.md');
  if (!fs.existsSync(readmePath)) {
    console.error('❌ Missing File: README.md');
    process.exit(1);
  }

  const readmeContent = fs.readFileSync(readmePath, 'utf8');
  
  // Find all links to topics in README (e.g. topics/01-core-concepts-architecture.md)
  const topicLinkRegex = /topics\/[a-zA-Z0-9_\-\.]+\.md/g;
  const linksInReadme = readmeContent.match(topicLinkRegex) || [];
  
  console.log(`\nFound ${linksInReadme.length} topic links in README.md.`);
  
  // Get all files in topics directory
  const filesInTopics = fs.readdirSync(TOPICS_DIR).filter(f => f.endsWith('.md') && f !== 'template-topic.md');
  
  // Check if every link in README actually exists as a file
  linksInReadme.forEach(link => {
    const filename = path.basename(link);
    const filePath = path.join(TOPICS_DIR, filename);
    if (!fs.existsSync(filePath)) {
      console.error(`❌ Broken Link in README.md: ${link} (File does not exist)`);
      issues++;
    }
  });

  // Check if every file in topics/ is linked in README
  filesInTopics.forEach(file => {
    const linkStr = `topics/${file}`;
    if (!readmeContent.includes(linkStr)) {
      console.warn(`⚠️ Warning: Topic file /topics/${file} exists but is not linked in README.md`);
    }
  });

  // 3. Check for naming consistency (kebab-case)
  console.log('\nChecking file naming conventions...');
  filesInTopics.forEach(file => {
    if (!/^\d{2}-[a-z0-9\-]+\.md$/.test(file)) {
      console.error(`❌ Non-standard file name: topics/${file} (Should match 02-event-loop-call-stack.md format)`);
      issues++;
    }
  });

  console.log(`\nAudit completed with ${issues} issue(s).`);
  process.exit(issues === 0 ? 0 : 1);
};

runAudit();
