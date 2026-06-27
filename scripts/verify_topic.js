import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const defaultPath = path.resolve(__dirname, '../topics/01-core-concepts-architecture.md');
const TOPIC_PATH = process.argv[2] ? path.resolve(process.cwd(), process.argv[2]) : defaultPath;

const verifyTopic = () => {
  console.log(`Starting validation for: ${path.basename(TOPIC_PATH)}`);
  
  if (!fs.existsSync(TOPIC_PATH)) {
    console.error(`❌ Error: Topic file does not exist at "${TOPIC_PATH}".`);
    process.exit(1);
  }

  const content = fs.readFileSync(TOPIC_PATH, 'utf8');
  let errors = 0;

  // 1. Check for placeholders and TODOs
  const placeholders = [
    /\btodo\b/i,
    /\[placeholder\]/i,
    /\[insert\s+(?:ascii|diagram|flowchart|code|image|text)/i,
    /\[provide\s+(?:a|line-by-line|modular|beginner-friendly|code)/i,
    /\[write\s+(?:your|code|here|details|explanation|content)/i,
    /\[explain\s+(?:internally|the|performance|history)/i,
    /\[title\s+in/i,
    /\[शीर्षक\b/i,
    /\[परिचय\b/i
  ];

  placeholders.forEach((regex) => {
    const match = content.match(regex);
    if (match) {
      console.error(`❌ Error: Found placeholder or TODO matching "${match[0]}"`);
      errors++;
    }
  });

  // 2. Check for English Headings 1 to 35
  console.log('Verifying English headings (1 to 35)...');
  for (let i = 1; i <= 35; i++) {
    const enHeadingRegex = new RegExp(`^##\\s+${i}\\.\\s+`, 'm');
    if (!enHeadingRegex.test(content)) {
      console.error(`❌ Error: Missing English heading for section ${i}`);
      errors++;
    }
  }

  // 3. Verify JavaScript Code Blocks are Syntactically Correct
  console.log('Verifying JavaScript code blocks syntax...');
  const codeBlockRegex = /```(?:javascript|js)\b([\s\S]*?)```/g;
  let match;
  let codeBlockIndex = 1;
  while ((match = codeBlockRegex.exec(content)) !== null) {
    const code = match[1];
    let wrappedCode = '';
    try {
      // Clean ESM syntax because vm.Script compiles in Script (non-module) context by default
      let cleanCode = code
        .replace(/import[ \t]+[\s\S]*?[ \t]+from[ \t]+['"].*?['"];?/g, '')
        .replace(/import[ \t]+['"].*?['"];?/g, '')
        .replace(/export[ \t]+default[ \t]+/g, 'const defaultExport = ')
        .replace(/export[ \t]+(const|let|var|function|class)[ \t]+/g, '$1 ')
        .replace(/export[ \t]+\{[\s\S]*?\}?;?/g, '')
        .replace(/import\.meta/g, "({ url: 'file://' })")
        .replace(/\{\s*\.\.\.\s*\}/g, '{}'); // Clean empty placeholder blocks
      
      // Wrap code blocks representing raw object/schema mappings (lines containing key: value declarations at top level)
      if (/^\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*:/m.test(cleanCode) && !/const|let|var|function|class|await|;|http|app|server/.test(cleanCode)) {
        cleanCode = `const mockObj = {\n${cleanCode}\n};`;
      }
      
      // Split into separate block scopes to avoid redeclaration errors (e.g. BAD vs GOOD)
      const scopedCode = cleanCode.replace(/^[ \t]*\/\/[ \t]*(good|bad|correct|incorrect|before|after|wrong|right|fix|improved|ok|fail|option|step|alternative|solution|usage)\b/gim, '} {\n$&');
      
      // Wrap code in an async IIFE to support top-level await syntax validation
      wrappedCode = `(async () => {\n{\n${scopedCode}\n}\n})();`;
      
      new vm.Script(wrappedCode);
      console.log(`✅ Code block ${codeBlockIndex} syntax is valid.`);
    } catch (e) {
      console.error(`❌ Error: Syntax error in Code Block ${codeBlockIndex}: ${e.message}`);
      console.error('--- Cleaned Code ---');
      console.error(wrappedCode);
      console.error('--------------------');
      errors++;
    }
    codeBlockIndex++;
  }

  // 4. Verify Bilingual Markers
  if (!content.includes('🇺🇸') || !content.includes('🇮🇳')) {
    console.error('❌ Error: Missing bilingual flag icons (🇺🇸 or 🇮🇳).');
    errors++;
  }

  if (errors === 0) {
    console.log('\n🎉 SUCCESS: All validation checks passed! Topic is publish-ready.');
    process.exit(0);
  } else {
    console.error(`\n❌ FAILED: Found ${errors} validation error(s).`);
    process.exit(1);
  }
};

verifyTopic();
