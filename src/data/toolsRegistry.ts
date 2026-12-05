import {
  FileText,
  ListFilter,
  Eraser,
  CaseSensitive,
  GitCompare,
  Link2,
  Replace,
  ArrowDownAZ,
  TextQuote,
  Sparkles,
  Clock,
  AlignLeft,
  Gauge,
  Hash,
  Eye,
  Maximize2,
  Captions,
  TrendingUp,
  Mic,
  Share2,
  BadgePercent,
  ReceiptIndianRupee,
  ChartNoAxesCombined,
  Landmark,
  Percent,
  GraduationCap,
  Cake,
  CalendarRange,
  Users,
  BriefcaseBusiness,
  Files,
  FileDown,
  FileImage,
  Images,
  ImageDown,
  Scaling,
  RefreshCw,
  QrCode,
  KeyRound,
  Calculator,
  PiggyBank,
  Coins,
  ArrowLeftRight,
  Repeat,
  MailSearch,
  Globe,
  Braces,
  Binary,
} from 'lucide-react';
import { CategoryDefinition, CategorySlug, ToolDefinition } from '../types/tool';
import {
  WordCharacterCounterTool,
  RemoveDuplicateLinesTool,
  RemoveExtraSpacesTool,
  TextCaseConverterTool,
  TextDiffCheckerTool,
  UrlSlugGeneratorTool,
  FindAndReplaceTextTool,
  AlphabeticalLineSorterTool,
  AddPrefixSuffixLinesTool,
  RemoveSpecialCharactersTool,
  ReverseTextTool,
  TextRepeaterTool,
  ExtractEmailsTool,
  ExtractUrlsTool,
} from '../components/tools/TextTools';
import {
  YoutubeTimestampGeneratorTool,
  SocialLineBreakFormatterTool,
  SocialCharacterLimitCheckerTool,
  HashtagCleanerTool,
  DescriptionFoldPreviewerTool,
  AspectRatioCalculatorTool,
  SrtToPlainTextTool,
  EngagementRateCalculatorTool,
  ScriptSpeakingTimeCalculatorTool,
  UtmLinkBuilderTool,
} from '../components/tools/CreatorTools';
import {
  DiscountCalculatorTool,
  GstCalculatorTool,
  ProfitMarginCalculatorTool,
  LoanPrepaymentCalculatorTool,
  PercentageCalculatorTool,
  CgpaToPercentageTool,
  AgeCalculatorTool,
  DateDifferenceCalculatorTool,
  SplitBillCalculatorTool,
  FreelanceHourlyRateCalculatorTool,
  EmiCalculatorTool,
  SipCalculatorTool,
  CompoundInterestCalculatorTool,
  SimpleInterestCalculatorTool,
} from '../components/tools/CalculatorTools';
import {
  MergePdfTool,
  CompressPdfTool,
  JpgToPdfTool,
  PdfToJpgTool,
  CompressImageTool,
  ResizeImageTool,
  PngToJpgTool,
  JpgToPngTool,
} from '../components/tools/PdfImageTools';
import {
  QrCodeGeneratorTool,
  PasswordGeneratorTool,
  JsonFormatterTool,
  Base64ConverterTool,
} from '../components/tools/DeveloperTools';
import { extendedToolsRegistry } from './extendedToolsRegistry';

export const CANONICAL_BASE = 'https://utilbox.fsite.workers.dev';
export const GOOGLE_SITE_VERIFICATION = 'O-cwM9ZbFyQTKNhBrz5rAwGtTt0IfJTbesgGLxEwL6U';

export const FEATURED_HOME_SLUGS: string[] = [
  'word-character-counter',
  'merge-pdf',
  'compress-image',
  'gst-calculator',
  'emi-calculator',
  'sip-calculator',
  'text-case-converter',
  'remove-duplicate-lines',
  'compress-pdf',
  'resize-image',
  'qr-code-generator',
  'json-formatter',
  'discount-calculator',
  'percentage-calculator',
];

export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: 'calculators',
    name: 'Smart Financial, Tax & Everyday Calculators',
    shortName: 'Calculators',
    headline: 'Smart Financial, Loan, Tax & Decision Calculators',
    description:
      'Calculate Loan EMI, SIP mutual fund returns, Compound & Simple Interest, Indian GST (CGST+SGST & IGST), stacked discounts, profit margins, CGPA, and working days.',
    seoGuidanceTitle: 'Instant Financial, Investment, Tax & Date Calculators',
    seoGuidanceParagraphs: [
      'Everyday financial, lending, and investment decisions should not require building complex spreadsheets from scratch. Whether you are computing monthly Home/Car Loan EMIs, projecting 15-year SIP wealth compounding, or extracting 18% GST from an inclusive invoice with CGST/SGST vs IGST splits, accurate formulas matter.',
      'All 14 UtilBox calculators update live as you type using tabular numerals for jitter-free comparisons, visual principal-vs-interest bars, and one-click summary copy.',
    ],
  },
  {
    slug: 'text-tools',
    name: 'Text, Formatting & Content Cleaning Tools',
    shortName: 'Text Tools',
    headline: 'Text, Formatting, Extraction & Cleaning Tools',
    description:
      'Count words and speaking time, deduplicate lists and URLs, convert 11 text cases, reverse or repeat text, extract emails and links, and generate SEO slugs locally.',
    seoGuidanceTitle: 'Why Browser-Side Text Processing Is Faster and Safer',
    seoGuidanceParagraphs: [
      'Writers, editors, software engineers, and SEO specialists routinely handle confidential drafts, internal CSV exports, and raw logs. Unlike cloud-based text processors that upload pasted content to external servers, every text utility on UtilBox executes 100% locally inside your browser tab.',
      'From stripping duplicate rows and extracting email addresses or URLs to converting between camelCase, PascalCase, CONSTANT_CASE, Title Case, and kebab-case, transformations happen in milliseconds.',
    ],
  },
  {
    slug: 'pdf-image-tools',
    name: 'PDF & Image Conversion and Compression Tools',
    shortName: 'PDF & Image',
    headline: 'Local Browser PDF & Image Compression, Resize & Conversion Tools',
    description:
      'Merge PDFs, compress PDF size, convert JPG to PDF and PDF to JPG, compress JPG/PNG images, resize photos, and convert PNG ↔ JPG 100% locally in your browser.',
    seoGuidanceTitle: 'Zero-Upload PDF & Image Processing Inside Your Browser',
    seoGuidanceParagraphs: [
      'Most online PDF mergers and image compressors upload your sensitive contracts, ID scans, bank statements, and personal photos to remote cloud servers. UtilBox processes every PDF and image file directly inside your device memory using WebAssembly, HTML5 Canvas, and native ArrayBuffer streams.',
      'Because your files never travel over the internet, large multi-page PDF merges, JPG-to-PDF packets, and high-resolution PNG/JPG compressions finish almost instantaneously with complete privacy.',
    ],
  },
  {
    slug: 'creator-tools',
    name: 'Creator & Social Media Utility Tools',
    shortName: 'Creator Tools',
    headline: 'Creator & Social Media Utility Tools',
    description:
      'Format collapse-proof social captions, validate YouTube chapter timestamps, preview description fold cutoffs, clean SRT transcripts, and build UTM links.',
    seoGuidanceTitle: 'Precision Utilities for Video Creators, Marketers & Social Teams',
    seoGuidanceParagraphs: [
      'Publishing high-performing content across YouTube, Instagram, LinkedIn, and X demands strict adherence to platform formatting rules. A single missing 00:00 timestamp disables YouTube video chapters, and unformatted blank lines collapse inside Instagram and LinkedIn captions.',
      'Our creator suite gives you real-time character limit bars, above-the-fold truncation previews, aspect ratio calculators for 16:9 and 9:16 video, and instant SRT-to-transcript extraction without watermarks or sign-up walls.',
    ],
  },
  {
    slug: 'developer-tools',
    name: 'Developer, Security & Encoding Utilities',
    shortName: 'Developer',
    headline: 'Developer, JSON, Base64, QR Code & Password Utilities',
    description:
      'Format and validate JSON with syntax error pinning, encode/decode UTF-8 Base64 strings, generate custom SVG/PNG QR codes, and create cryptographic passwords.',
    seoGuidanceTitle: 'Zero-Telemetry Developer & Security Utilities',
    seoGuidanceParagraphs: [
      'Pasting production JSON payloads, API tokens, or Base64 credentials into ad-heavy debugging sites is a major security risk. UtilBox runs all JSON parsing, Base64 UTF-8 encoding, QR matrix generation, and Web Crypto password generation strictly offline inside your browser context.',
      'Validate deeply nested JSON structures, inspect exact line and column syntax errors, generate high-DPI QR codes with custom colors, and roll high-entropy passwords with zero network calls.',
    ],
  },
];

const rawToolsRegistry: ToolDefinition[] = [
  // ==================== CATEGORY 1: TEXT TOOLS ====================
  {
    slug: 'word-character-counter',
    name: 'Word Counter',
    h1: 'Free Word Counter & Character Counter',
    shortTitle: 'Word Counter',
    targetKeyword: 'Word Counter',
    seoTitle: 'Word Counter – Free Word Counter & Character Counter | UtilBox',
    category: 'text-tools',
    popular: true,
    featuredOnHome: true,
    icon: FileText,
    description:
      'Count words, characters with and without spaces, sentences, paragraphs, lines, and estimated reading and speaking time in real time.',
    keywords: ['word counter', 'character counter', 'reading time calculator', 'speaking time counter', 'letter count', 'essay word count'],
    relatedSlugs: ['social-character-limit-checker', 'script-speaking-time-calculator', 'remove-extra-spaces', 'text-case-converter'],
    howToUse: [
      'Type or paste your article, essay, code comments, or speech draft into the text editor.',
      'Review live word count, character count (with and without spaces), sentence count, paragraph count, and line metrics above the editor.',
      'Adjust both the Reading Speed (150–300 WPM) and Speaking Speed (120–165 WPM) dropdowns to match your target delivery pace.',
      'Click "Copy Text & Stats" to copy a formatted metric report along with your full text.',
    ],
    examples: [
      {
        title: 'Blog Post SEO Meta & Speech Length Check',
        input: 'UtilBox runs 100% locally inside your web browser. Fast, private, and free.',
        output: 'Words: 12 | Characters: 75 (No spaces: 64) | Sentences: 2 | Reading Time: 4s | Speaking Time: 6s',
      },
    ],
    faqs: [
      {
        question: 'How are reading time and speaking time calculated in this word counter?',
        answer:
          'Reading time divides your total word count by silent reading speed (default 200 WPM), while speaking time divides the word count by spoken delivery speed (default 140 WPM for conversational presentations).',
      },
      {
        question: 'Does the character counter include spaces and line breaks?',
        answer:
          'We display both metrics simultaneously: "Characters" includes all spaces and punctuation, while "No Spaces" strips all whitespace characters so you can verify strict academic or translation character counts.',
      },
      {
        question: 'Is my pasted text sent to any external server?',
        answer:
          'No. All word, sentence, character, and duration calculations happen 100% locally in your browser memory using client-side JavaScript.',
      },
    ],
    component: WordCharacterCounterTool,
  },
  {
    slug: 'remove-duplicate-lines',
    name: 'Remove Duplicate Lines',
    h1: 'Free Duplicate Line Remover',
    shortTitle: 'Remove Duplicate Lines',
    targetKeyword: 'Remove Duplicate Lines',
    seoTitle: 'Remove Duplicate Lines – Free Duplicate Line Remover | UtilBox',
    category: 'text-tools',
    popular: true,
    icon: ListFilter,
    description:
      'Remove duplicate lines from text, URL lists, or uploaded .TXT/.CSV files with A–Z sorting, Keep First vs Keep Last, Only Show Duplicates, and URL normalization.',
    keywords: ['remove duplicate lines', 'duplicate line remover', 'deduplicate urls', 'only show duplicates', 'csv duplicate remover'],
    relatedSlugs: ['alphabetical-line-sorter', 'remove-extra-spaces', 'hashtag-cleaner', 'add-prefix-suffix-lines'],
    howToUse: [
      'Paste your multi-line list into the editor or click "Upload .TXT / .CSV" to load a local text or CSV file directly in your browser.',
      'Choose whether to Keep First or Keep Last occurrence of duplicated lines, and optionally enable "Sort A–Z" or "Only Show Duplicates".',
      'Enable "URL Duplicate Detection" when cleaning backlink or sitemap lists to normalize http/https, www prefixes, and trailing slashes.',
      'Click the Copy button to copy your deduplicated or isolated duplicate lines.',
    ],
    examples: [
      {
        title: 'Deduplicating URLs with Trailing Slashes & Protocol Variations',
        input: 'https://utilbox.fsite.workers.dev/gst-calculator\nhttp://www.utilbox.fsite.workers.dev/gst-calculator/\nhttps://utilbox.fsite.workers.dev/age-calculator',
        output: 'With URL Duplicate Detection enabled: 2 unique URLs kept (1 normalized duplicate removed)',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between "Keep First" and "Keep Last"?',
        answer:
          'When a line appears multiple times in your list, "Keep First" retains the line at its earliest position and discards later repeats, whereas "Keep Last" discards earlier appearances and retains the final occurrence in the list.',
      },
      {
        question: 'How does "URL Duplicate Detection" work?',
        answer:
          'When enabled, the tool compares lines after stripping http:// or https://, removing leading www., lowercasing the domain, and stripping trailing slashes (/) so equivalent URLs are recognized as duplicates.',
      },
      {
        question: 'What does "Only Show Duplicates" do?',
        answer:
          'Instead of returning all unique items, "Only Show Duplicates" filters your list to display strictly the lines that appeared two or more times—ideal for auditing repeated emails, SKUs, or conflicting redirects.',
      },
      {
        question: 'Are uploaded .TXT and .CSV files processed on a server?',
        answer:
          'No. Uploaded files are read directly in your browser using the standard HTML5 FileReader API and never leave your computer.',
      },
    ],
    component: RemoveDuplicateLinesTool,
  },
  {
    slug: 'remove-extra-spaces',
    name: 'Remove Extra Spaces',
    h1: 'Remove Extra Spaces & Blank Lines Online',
    shortTitle: 'Remove Extra Spaces',
    targetKeyword: 'Remove Extra Spaces',
    seoTitle: 'Remove Extra Spaces – Clean Double Spaces & Blank Lines | UtilBox',
    category: 'text-tools',
    icon: Eraser,
    description:
      'Collapse multiple consecutive spaces and tabs into single spaces, trim line edges, and remove or normalize extra blank lines instantly.',
    keywords: ['remove extra spaces', 'whitespace remover', 'remove double spaces', 'remove blank lines', 'trim text online'],
    relatedSlugs: ['remove-duplicate-lines', 'social-line-break-formatter', 'word-character-counter', 'remove-special-characters'],
    howToUse: [
      'Paste text containing accidental double spaces, tabs, or large gaps of empty lines.',
      'Choose whether to collapse multiple horizontal spaces and trim leading/trailing spaces on each line.',
      'Select how to handle vertical blank lines: collapse to a single blank line, remove all blank lines, or keep original spacing.',
      'Copy the cleaned output with one click.',
    ],
    examples: [
      {
        title: 'Normalizing PDF Copy-Paste Text',
        input: 'Quarterly    revenue   increased   by   18%.\n\n\n\nOperating   costs   remained   flat.',
        output: 'Quarterly revenue increased by 18%.\n\nOperating costs remained flat.',
      },
    ],
    faqs: [
      {
        question: 'Does this tool also convert tab characters into single spaces?',
        answer:
          'Yes. When "Collapse multiple spaces to single space" is checked, consecutive spaces and horizontal tab characters within a line are normalized to a single standard space.',
      },
      {
        question: 'What is the difference between collapsing and removing blank lines?',
        answer:
          'Collapsing blank lines keeps paragraph separation by turning 3 or more newlines into a clean double newline, whereas "Remove all blank lines" packs every non-empty line consecutively.',
      },
      {
        question: 'Will it strip single spaces between words?',
        answer:
          'No. Standard single spaces separating words are preserved so your sentences remain properly formatted.',
      },
    ],
    component: RemoveExtraSpacesTool,
  },
  {
    slug: 'text-case-converter',
    name: 'Text Case Converter',
    h1: 'Free Text Case Converter Online',
    shortTitle: 'Text Case Converter',
    targetKeyword: 'Text Case Converter',
    seoTitle: 'Text Case Converter – Convert UPPERCASE, Title Case, PascalCase & More | UtilBox',
    category: 'text-tools',
    popular: true,
    icon: CaseSensitive,
    description:
      'Convert text between 11 case formats: UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, CONSTANT_CASE, kebab-case, InVeRsE CaSe, and Alternating Case.',
    keywords: ['text case converter', 'title case converter', 'pascalcase converter', 'constant_case', 'camelcase', 'snake_case', 'inverse case'],
    relatedSlugs: ['url-slug-generator', 'word-character-counter', 'remove-special-characters', 'find-and-replace-text'],
    howToUse: [
      'Paste or type your headings, sentences, or code identifiers into the Source Text field.',
      'Select any of the 11 case format buttons (UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, CONSTANT_CASE, kebab-case, InVeRsE CaSe, or Alternating Case).',
      'Read the live behavioral rule banner above the editor and click the Copy button to copy the converted output.',
    ],
    examples: [
      {
        title: 'Comparing Sentence case vs Title Case vs PascalCase vs CONSTANT_CASE',
        input: 'user account verification status in production',
        output:
          'Sentence case: User account verification status in production\nTitle Case: User Account Verification Status in Production\nPascalCase: UserAccountVerificationStatusInProduction\nCONSTANT_CASE: USER_ACCOUNT_VERIFICATION_STATUS_IN_PRODUCTION',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between Sentence case and Title Case?',
        answer:
          'Sentence case capitalizes only the very first letter of each sentence (just like standard body prose), whereas Title Case capitalizes every principal noun, verb, adjective, and adverb while keeping minor prepositions and articles ("in", "of", "the", "and") lowercase unless they appear first or last.',
      },
      {
        question: 'How do camelCase, PascalCase, snake_case, and CONSTANT_CASE differ for developers?',
        answer:
          'camelCase starts with a lowercase letter and capitalizes subsequent words (userProfileId); PascalCase capitalizes every word including the first (UserProfileId); snake_case joins lowercase words with underscores (user_profile_id); and CONSTANT_CASE joins uppercase words with underscores (USER_PROFILE_ID).',
      },
      {
        question: 'What is the difference between InVeRsE CaSe and Alternating Case?',
        answer:
          'InVeRsE CaSe flips the existing case of each character in your input ("Hello" becomes "hELLO"), whereas Alternating Case ignores the original casing and alternates lowercase and uppercase letters sequentially across the text ("hello" becomes "hElLo").',
      },
      {
        question: 'Can I convert an already camelCase or PascalCase identifier into snake_case or CONSTANT_CASE?',
        answer:
          'Yes. Our word splitter automatically detects uppercase word boundaries inside camelCase and PascalCase strings so "maxRetryCount" converts cleanly to "MAX_RETRY_COUNT" or "max-retry-count".',
      },
    ],
    component: TextCaseConverterTool,
  },
  {
    slug: 'text-diff-checker',
    name: 'Text Diff Checker',
    h1: 'Text Diff Checker – Compare Two Texts',
    shortTitle: 'Text Diff Checker',
    targetKeyword: 'Text Diff Checker',
    seoTitle: 'Text Diff Checker – Compare Two Texts Online Line-by-Line | UtilBox',
    category: 'text-tools',
    icon: GitCompare,
    description:
      'Compare original text against modified text line-by-line to spot additions, deletions, and edits with color-coded highlights.',
    keywords: ['text diff checker', 'compare two texts', 'text difference online', 'code diff viewer', 'line comparison tool'],
    relatedSlugs: ['find-and-replace-text', 'remove-duplicate-lines', 'word-character-counter', 'remove-extra-spaces'],
    howToUse: [
      'Paste the baseline version into "Original Text (A)" and the updated version into "Modified Text (B)".',
      'Optionally check "Ignore leading/trailing whitespace differences" to focus strictly on content changes.',
      'Inspect the line-by-line comparison table below to see added (+), removed (-), and modified (~) lines.',
      'Click "Copy Unified Diff" to copy a plain-text patch summary.',
    ],
    examples: [
      {
        title: 'Comparing Configuration File Edits',
        input: 'Original: MAX_RETRIES = 3 | Modified: MAX_RETRIES = 5',
        output: '- MAX_RETRIES = 3\n+ MAX_RETRIES = 5 (1 Modified line highlighted)',
      },
    ],
    faqs: [
      {
        question: 'Is my code or contract text uploaded when comparing diffs?',
        answer:
          'Never. Both text panes are compared locally inside your browser tab, making it safe for comparing private configuration files, legal drafts, and source code.',
      },
      {
        question: 'What do the +, -, and ~ indicators represent?',
        answer:
          'A plus (+) indicates a newly added line, a minus (-) indicates a removed line, and a tilde (~) highlights a line number where the content was modified between versions.',
      },
      {
        question: 'Can I ignore indentation changes?',
        answer:
          'Yes. Toggle "Ignore leading/trailing whitespace differences" to prevent indentation changes from flagging lines as modified.',
      },
    ],
    component: TextDiffCheckerTool,
  },
  {
    slug: 'url-slug-generator',
    name: 'URL Slug Generator',
    h1: 'Free SEO URL Slug Generator',
    shortTitle: 'URL Slug Generator',
    targetKeyword: 'URL Slug Generator',
    seoTitle: 'URL Slug Generator – Free SEO URL Slug Generator | UtilBox',
    category: 'text-tools',
    icon: Link2,
    description:
      'Transform article titles and product names into clean, lowercase, hyphenated SEO URL slugs with optional stop-word removal and length caps.',
    keywords: ['url slug generator', 'seo url slug', 'permalink generator', 'clean url creator', 'hyphenate title'],
    relatedSlugs: ['utm-link-builder', 'text-case-converter', 'remove-special-characters', 'add-prefix-suffix-lines'],
    howToUse: [
      'Enter one or more blog titles, page headings, or product names (one per line).',
      'Check "Strip SEO stop words" if you want shorter slugs without filler words like "the", "and", or "in".',
      'Set a maximum character length if your CMS enforces strict URL slug limits.',
      'Click "Copy Slug(s)" to copy the clean hyphenated URL slugs.',
    ],
    examples: [
      {
        title: 'Turning an Article Headline into a Clean URL Slug',
        input: '10 Proven Ways to Improve Core Web Vitals & SEO in 2026!',
        output: 'With stop words: 10-proven-ways-to-improve-core-web-vitals-seo-in-2026 | Stripped: 10-proven-ways-improve-core-web-vitals-seo-2026',
      },
    ],
    faqs: [
      {
        question: 'Why are lowercase hyphenated slugs recommended for SEO?',
        answer:
          'Search engines like Google treat hyphens (-) as word separators in URLs, whereas underscores or spaces can cause indexing ambiguity. Lowercase slugs also prevent duplicate URL issues caused by case sensitivity.',
      },
      {
        question: 'How does the generator handle accented characters like é, ü, or ñ?',
        answer:
          'It normalizes Unicode diacritics into their clean ASCII equivalents (e.g., "Café Résumé" becomes "cafe-resume") before stripping special symbols.',
      },
      {
        question: 'Can I generate slugs for 50 blog titles at once?',
        answer:
          'Yes. Paste each title on a new line, and the output box will generate a corresponding slug on each line.',
      },
    ],
    component: UrlSlugGeneratorTool,
  },
  {
    slug: 'find-and-replace-text',
    name: 'Find and Replace Text',
    h1: 'Find and Replace Text Online',
    shortTitle: 'Find & Replace Text',
    targetKeyword: 'Find and Replace Text',
    seoTitle: 'Find and Replace Text Online – Instant String & Regex Replacer | UtilBox',
    category: 'text-tools',
    icon: Replace,
    description:
      'Search and replace words, phrases, or regular expression patterns across large text blocks with live match counts.',
    keywords: ['find and replace text', 'search replace text online', 'regex replace online', 'bulk text replace'],
    relatedSlugs: ['text-diff-checker', 'remove-special-characters', 'add-prefix-suffix-lines', 'remove-extra-spaces'],
    howToUse: [
      'Paste your source content into the Source Text box.',
      'Enter the target substring or pattern in "Find What" and the new text in "Replace With".',
      'Use the checkboxes to enable Case-sensitive matching, Whole words only, or Regular Expression (Regex) mode.',
      'Verify the live "Replacements made" counter and copy your updated text.',
    ],
    examples: [
      {
        title: 'Updating Year References Across a Document',
        input: 'Find: 2025 | Replace: 2026 | Text: "Review the 2025 Q4 metrics and 2025 audit."',
        output: '"Review the 2026 Q4 metrics and 2026 audit." (2 replacements made)',
      },
    ],
    faqs: [
      {
        question: 'How do I delete all occurrences of a word instead of replacing it?',
        answer:
          'Enter the word you want to remove in "Find What" and leave the "Replace With" box completely empty.',
      },
      {
        question: 'What does "Match whole words only" do?',
        answer:
          'It wraps your search term in word boundaries (\\b) so searching for "cat" will replace the standalone word "cat" without altering words like "category" or "catalog".',
      },
      {
        question: 'Does Regular Expression mode support capture groups?',
        answer:
          'Yes. In Regex mode, you can use standard JavaScript capture groups like $1, $2 in the "Replace With" field.',
      },
    ],
    component: FindAndReplaceTextTool,
  },
  {
    slug: 'alphabetical-line-sorter',
    name: 'Alphabetical Line Sorter',
    h1: 'Alphabetical Line Sorter (A–Z / Z–A)',
    shortTitle: 'Alphabetical Line Sorter',
    targetKeyword: 'Alphabetical Line Sorter',
    seoTitle: 'Alphabetical Line Sorter (A–Z / Z–A) – Sort Lists Online | UtilBox',
    category: 'text-tools',
    icon: ArrowDownAZ,
    description:
      'Sort multi-line lists A to Z, Z to A, by natural numeric order, or by line character length with optional deduplication.',
    keywords: ['alphabetical line sorter', 'sort lines a-z', 'reverse alphabetical sorter', 'natural numeric sort', 'sort by line length'],
    relatedSlugs: ['remove-duplicate-lines', 'add-prefix-suffix-lines', 'remove-extra-spaces', 'hashtag-cleaner'],
    howToUse: [
      'Paste your unsorted list of items, names, imports, or tasks (one item per line).',
      'Select your desired Sort Mode: A → Z, Z → A, Natural Numeric, Shortest → Longest, Longest → Shortest, or Flip Order.',
      'Optionally check "Remove duplicate lines" to sort and deduplicate in a single pass.',
      'Click "Copy Sorted Lines" to copy the organized list.',
    ],
    examples: [
      {
        title: 'Natural Numeric Sorting vs Standard ASCII Sorting',
        input: 'Task 10\nTask 2\nTask 1',
        output: 'Task 1\nTask 2\nTask 10 (Natural numeric order places 2 before 10)',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between A → Z and Natural Numeric sorting?',
        answer:
          'Standard A → Z sorting compares characters left-to-right (putting "Item 10" before "Item 2"), while Natural Numeric sorting recognizes multi-digit numbers and sorts "Item 2" before "Item 10".',
      },
      {
        question: 'Can I reverse the current order of lines without sorting alphabetically?',
        answer:
          'Yes. Select "Flip Current Line Order" from the Sort Mode dropdown to reverse the list from bottom to top.',
      },
      {
        question: 'Are empty lines included in the sorted output?',
        answer:
          'By default, "Remove empty lines" is enabled so blank lines do not pile up at the top of your sorted output.',
      },
    ],
    component: AlphabeticalLineSorterTool,
  },
  {
    slug: 'add-prefix-suffix-lines',
    name: 'Add Prefix to Lines',
    h1: 'Add Prefix & Suffix to Lines Online',
    shortTitle: 'Add Prefix & Suffix',
    targetKeyword: 'Add Prefix to Lines',
    seoTitle: 'Add Prefix to Lines – Add Prefix & Suffix to Lines Online | UtilBox',
    category: 'text-tools',
    icon: TextQuote,
    description:
      'Prepend custom prefixes, append suffixes, or add sequential line numbers to every line in a text list.',
    keywords: ['add prefix to lines', 'add suffix to lines', 'wrap lines in quotes', 'number lines online', 'bulk line formatter'],
    relatedSlugs: ['alphabetical-line-sorter', 'remove-duplicate-lines', 'find-and-replace-text', 'url-slug-generator'],
    howToUse: [
      'Paste your raw list of lines into the Input Lines editor.',
      'Type any characters you want added to the start of each line in the "Prefix" field.',
      'Type any characters you want added to the end of each line in the "Suffix" field.',
      'Toggle sequential line numbering if you need an ordered list (1., 2., 3.), then copy the result.',
    ],
    examples: [
      {
        title: 'Wrapping Plain Slugs into Full URLs or SQL Strings',
        input: 'Lines: alpha, beta | Prefix: "https://example.com/" | Suffix: "/"',
        output: 'https://example.com/alpha/\nhttps://example.com/beta/',
      },
    ],
    faqs: [
      {
        question: 'Can I wrap lines in HTML tags or quotes for SQL queries?',
        answer:
          'Yes. Set Prefix to "\'" and Suffix to "\'," to turn a column of IDs into a comma-separated SQL IN() list, or use "<li>" and "</li>" for HTML lists.',
      },
      {
        question: 'Will it add prefixes to blank lines?',
        answer:
          'When "Skip empty lines" is checked (the default), blank lines are left untouched.',
      },
      {
        question: 'How does sequential line numbering interact with a custom prefix?',
        answer:
          'When enabled, the line number ("1. ") is prepended first, immediately followed by your custom prefix and line text.',
      },
    ],
    component: AddPrefixSuffixLinesTool,
  },
  {
    slug: 'remove-special-characters',
    name: 'Remove Special Characters',
    h1: 'Remove Special Characters & Emojis Online',
    shortTitle: 'Remove Special Characters',
    targetKeyword: 'Remove Special Characters',
    seoTitle: 'Remove Special Characters & Emojis Online – Clean Text Tool | UtilBox',
    category: 'text-tools',
    icon: Sparkles,
    description:
      'Strip emojis, symbols, non-ASCII characters, or punctuation from text while preserving allowed separators and clean alphanumeric content.',
    keywords: ['remove special characters', 'remove emojis from text', 'strip symbols online', 'non-ascii remover', 'text sanitizer'],
    relatedSlugs: ['remove-extra-spaces', 'url-slug-generator', 'hashtag-cleaner', 'find-and-replace-text'],
    howToUse: [
      'Paste text containing emojis, decorative symbols, or noisy characters.',
      'Select which character classes to strip: Emojis & Pictographs, All Punctuation, or Non-ASCII characters.',
      'Customize the "Keep symbols" whitelist (such as .,?!-@_) to preserve email addresses, hyphens, or basic punctuation.',
      'Click "Copy Sanitized Text" to copy the cleaned result.',
    ],
    examples: [
      {
        title: 'Sanitizing Social Copy for CSV or Database Import',
        input: '🚀 Big Launch!! 🎉 Contact support@utilbox.dev ✨',
        output: 'Big Launch!! Contact support@utilbox.dev (Emojis stripped cleanly)',
      },
    ],
    faqs: [
      {
        question: 'How can I remove emojis while keeping normal punctuation and email addresses?',
        answer:
          'Leave "Strip Emojis & Pictographs" checked and keep "Strip All Punctuation" unchecked, with "@._-" in the Keep symbols field.',
      },
      {
        question: 'What does "Strip Non-ASCII characters" remove?',
        answer:
          'It removes all characters outside the standard 7-bit ASCII range (0x00–0x7F), including smart quotes, em-dashes, accented letters, and Unicode symbols.',
      },
      {
        question: 'Does the tool show how many characters were stripped?',
        answer:
          'Yes. The "Removed: X chars" counter above the output box updates live as you toggle filters.',
      },
    ],
    component: RemoveSpecialCharactersTool,
  },

  // ==================== CATEGORY 2: CREATOR TOOLS (11-20) ====================
  {
    slug: 'youtube-timestamp-generator',
    name: 'YouTube Timestamp Generator',
    h1: 'YouTube Chapter Timestamp Generator',
    shortTitle: 'YouTube Timestamp Generator',
    targetKeyword: 'YouTube Timestamp Generator',
    seoTitle: 'YouTube Timestamp Generator – Video Chapter Formatter | UtilBox',
    category: 'creator-tools',
    popular: true,
    icon: Clock,
    description:
      'Build and validate YouTube video chapter timestamps with automatic checks for 00:00 start, chronological order, and 10-second minimum duration.',
    keywords: ['youtube timestamp generator', 'youtube chapter generator', 'video chapters formatter', '00:00 timestamp validator'],
    relatedSlugs: ['description-fold-previewer', 'srt-to-plain-text', 'script-speaking-time-calculator', 'aspect-ratio-calculator'],
    howToUse: [
      'Enter each chapter start time (in MM:SS or HH:MM:SS format) and section title.',
      'Ensure Chapter 1 starts at 00:00 and include at least 3 chapters sorted chronologically.',
      'Pick your preferred separator style (e.g., "00:00 - Title" or "00:00 Title").',
      'Check the green validation indicator and click "Copy YouTube Chapters" to paste into your video description.',
    ],
    examples: [
      {
        title: 'Valid YouTube Video Chapter Block',
        input: 'Row 1: 00:00 Intro | Row 2: 01:30 Setup | Row 3: 04:15 Demo',
        output: '00:00 - Intro\n01:30 - Setup\n04:15 - Demo',
      },
    ],
    faqs: [
      {
        question: 'Why are my YouTube chapters not showing up on my video progress bar?',
        answer:
          'YouTube requires three strict rules for chapters to render: (1) the first timestamp must be 00:00, (2) there must be at least 3 timestamps listed in ascending order, and (3) each chapter must be at least 10 seconds long.',
      },
      {
        question: 'Can I use HH:MM:SS timestamps for videos longer than one hour?',
        answer:
          'Yes. Our validator supports both MM:SS (e.g., 05:30) and HH:MM:SS (e.g., 01:15:45) formats.',
      },
      {
        question: 'Where should I paste the generated timestamps?',
        answer:
          'Paste the copied block anywhere inside your YouTube video description—most creators place it right below the opening summary and links.',
      },
    ],
    component: YoutubeTimestampGeneratorTool,
  },
  {
    slug: 'social-line-break-formatter',
    name: 'Instagram Line Break Formatter',
    h1: 'Instagram & LinkedIn Line Break Formatter',
    shortTitle: 'Social Line Break Formatter',
    targetKeyword: 'Instagram Line Break Formatter',
    seoTitle: 'Instagram Line Break Formatter – Clean Caption & LinkedIn Spacer | UtilBox',
    category: 'creator-tools',
    icon: AlignLeft,
    description:
      'Format social media captions with collapse-proof blank lines so paragraphs stay cleanly spaced on Instagram, LinkedIn, and X.',
    keywords: ['instagram line break formatter', 'linkedin post formatter', 'caption spacer', 'invisible space instagram'],
    relatedSlugs: ['social-character-limit-checker', 'description-fold-previewer', 'hashtag-cleaner', 'remove-extra-spaces'],
    howToUse: [
      'Write or paste your multi-paragraph caption into the left editor using normal Enter/Return line breaks.',
      'Keep the invisible Braille spacer (U+2800) option enabled to prevent mobile apps from collapsing empty lines.',
      'Click "Copy Caption with Clean Line Breaks" and paste directly into Instagram, LinkedIn, or X.',
    ],
    examples: [
      {
        title: 'Preserving Multi-Paragraph Spacing in Instagram Captions',
        input: 'Hook line here.\n\nKey takeaway 1.\n\nCall to action.',
        output: 'Hook line here.\n[U+2800]\nKey takeaway 1.\n[U+2800]\nCall to action.',
      },
    ],
    faqs: [
      {
        question: 'Why does Instagram remove my blank lines when I publish a caption?',
        answer:
          'Mobile social feeds often strip standard empty newline sequences or trailing spaces. Inserting a zero-visual-footprint Unicode Braille blank character (U+2800) on empty lines forces the parser to preserve the vertical paragraph gap.',
      },
      {
        question: 'Does the invisible spacer work on LinkedIn and X as well?',
        answer:
          'Yes. Both LinkedIn and X render U+2800 as a clean blank line without visible dots or symbols.',
      },
      {
        question: 'Does this add many extra characters to my limit?',
        answer:
          'Each blank line uses just 1 invisible character, which has negligible impact on Instagram (2,200 limit) or LinkedIn (3,000 limit).',
      },
    ],
    component: SocialLineBreakFormatterTool,
  },
  {
    slug: 'social-character-limit-checker',
    name: 'Social Media Character Counter',
    h1: 'Social Media Character Limit Checker',
    shortTitle: 'Social Character Counter',
    targetKeyword: 'Social Media Character Counter',
    seoTitle: 'Social Media Character Counter – X, Instagram, LinkedIn & YouTube Limits | UtilBox',
    category: 'creator-tools',
    popular: true,
    icon: Gauge,
    description:
      'Check live character counts and remaining quotas simultaneously across X/Twitter, Instagram, LinkedIn, YouTube, and TikTok.',
    keywords: ['social media character counter', 'twitter character limit', 'linkedin post limit', 'instagram caption limit', 'youtube title length'],
    relatedSlugs: ['word-character-counter', 'description-fold-previewer', 'social-line-break-formatter', 'hashtag-cleaner'],
    howToUse: [
      'Paste or type your social post, bio, or video title into the main editor.',
      'Watch the 8 platform progress cards update live with remaining characters and color-coded status bars.',
      'Edit your copy until target platforms turn blue/green, then click "Copy Post Text".',
    ],
    examples: [
      {
        title: 'Cross-Posting a Launch Announcement to X and LinkedIn',
        input: '240-character product launch post',
        output: 'X / Twitter: 40 chars remaining | Instagram Bio: 90 chars over limit | LinkedIn Post: 2,760 chars remaining',
      },
    ],
    faqs: [
      {
        question: 'What are the exact character limits for major social platforms?',
        answer:
          'Standard limits tracked by this tool are: X/Twitter Post (280), Instagram Bio (150), Instagram Caption (2,200), LinkedIn Headline (220), LinkedIn Post (3,000), YouTube Title (100), YouTube Description (5,000), and TikTok Caption (4,000).',
      },
      {
        question: 'Do hashtags and line breaks count toward social media character limits?',
        answer:
          'Yes. Every letter, space, emoji, hashtag, and line break counts toward the total character quota on all platforms.',
      },
      {
        question: 'Why should YouTube titles stay under 70–100 characters?',
        answer:
          'YouTube enforces a hard 100-character limit on video titles, and titles longer than ~70 characters often truncate with an ellipsis on mobile search results.',
      },
    ],
    component: SocialCharacterLimitCheckerTool,
  },
  {
    slug: 'hashtag-cleaner',
    name: 'Hashtag Cleaner',
    h1: 'Hashtag Cleaner & Duplicate Remover',
    shortTitle: 'Hashtag Cleaner',
    targetKeyword: 'Hashtag Cleaner',
    seoTitle: 'Hashtag Cleaner & Duplicate Remover – Free Social Tag Tool | UtilBox',
    category: 'creator-tools',
    icon: Hash,
    description:
      'Extract, normalize, and deduplicate hashtags from messy lists while tracking the 30-tag Instagram limit in real time.',
    keywords: ['hashtag cleaner', 'remove duplicate hashtags', 'hashtag counter', 'instagram hashtag organizer'],
    relatedSlugs: ['remove-duplicate-lines', 'social-character-limit-checker', 'social-line-break-formatter', 'remove-special-characters'],
    howToUse: [
      'Paste hashtags or raw keywords separated by spaces, commas, or newlines.',
      'Choose whether to format the output as space-separated (#tag1 #tag2) or one hashtag per line.',
      'Optionally check "Convert all tags to lowercase" for a uniform look.',
      'Check the Unique Tags counter (which warns you if you exceed Instagram’s 30-tag cap) and copy the cleaned tags.',
    ],
    examples: [
      {
        title: 'Deduplicating a Mixed Hashtag Set',
        input: '#ReactJS, reactjs, #WebDev, #REACTJS, #TypeScript',
        output: '#ReactJS #WebDev #TypeScript (3 unique tags, 2 duplicates removed)',
      },
    ],
    faqs: [
      {
        question: 'What happens if I paste words that do not have a # prefix?',
        answer:
          'The tool automatically prepends a single # symbol to every valid alphanumeric word and strips accidental double hashes (##tag becomes #tag).',
      },
      {
        question: 'Are duplicate hashtags matched case-insensitively?',
        answer:
          'Yes. Social networks treat #WebDev and #webdev as the same hashtag, so our cleaner automatically removes case-insensitive duplicates.',
      },
      {
        question: 'Why does the counter highlight 30 tags?',
        answer:
          'Instagram rejects captions containing more than 30 hashtags, so our counter flags any list exceeding 30 unique tags.',
      },
    ],
    component: HashtagCleanerTool,
  },
  {
    slug: 'description-fold-previewer',
    name: 'YouTube Description Previewer',
    h1: 'YouTube Description & Bio Fold Previewer',
    shortTitle: 'Description Fold Previewer',
    targetKeyword: 'YouTube Description Previewer',
    seoTitle: 'YouTube Description Previewer – Bio & Post Fold Cutoff Checker | UtilBox',
    category: 'creator-tools',
    icon: Eye,
    description:
      'Preview exactly where YouTube descriptions, Instagram captions, and LinkedIn posts truncate before the "...more" button.',
    keywords: ['youtube description previewer', 'above the fold preview', 'see more truncation', 'linkedin post fold'],
    relatedSlugs: ['youtube-timestamp-generator', 'social-character-limit-checker', 'social-line-break-formatter', 'utm-link-builder'],
    howToUse: [
      'Type or paste your opening hook, primary link, and full post or description into the editor.',
      'Compare the live YouTube (~150 chars), Instagram (~125 chars), and LinkedIn (~210 chars) above-the-fold preview boxes.',
      'Adjust your first two sentences so your main call-to-action or hook is visible before "...more".',
    ],
    examples: [
      {
        title: 'Verifying a Primary CTA Link Appears Above the Fold',
        input: 'Get the free checklist at https://example.com — in today’s breakdown we cover 5 steps...',
        output: 'Visible in all 3 platform previews without requiring the viewer to click "...more".',
      },
    ],
    faqs: [
      {
        question: 'How many characters appear before "...more" on YouTube descriptions?',
        answer:
          'YouTube typically displays the first 150 characters (or first 2 to 3 lines) above the fold before collapsing the rest behind the "...more" button.',
      },
      {
        question: 'Where does Instagram truncate feed captions?',
        answer:
          'Instagram feed posts usually cut off around 125 characters (or after the first line break) with a "... more" tap target.',
      },
      {
        question: 'How can I maximize click-through rates from my description fold?',
        answer:
          'Place your strongest curiosity hook and primary destination URL within the first 120 characters on line 1.',
      },
    ],
    component: DescriptionFoldPreviewerTool,
  },
  {
    slug: 'aspect-ratio-calculator',
    name: 'Aspect Ratio Calculator',
    h1: 'Video & Image Aspect Ratio Calculator',
    shortTitle: 'Aspect Ratio Calculator',
    targetKeyword: 'Aspect Ratio Calculator',
    seoTitle: 'Aspect Ratio Calculator – 16:9, 9:16, 4:5 Video & Image Dimensions | UtilBox',
    category: 'creator-tools',
    icon: Maximize2,
    description:
      'Calculate exact pixel width and height for 16:9 widescreen, 9:16 Shorts/Reels, 1:1 square, 4:5 portrait, and custom video or image ratios.',
    keywords: ['aspect ratio calculator', '16:9 resolution calculator', '9:16 shorts dimensions', 'video resolution calculator', 'pixel dimensions'],
    relatedSlugs: ['youtube-timestamp-generator', 'script-speaking-time-calculator', 'percentage-calculator', 'srt-to-plain-text'],
    howToUse: [
      'Click a quick aspect ratio preset (16:9, 9:16, 1:1, 4:5, 21:9, or 4:3) or enter a custom ratio.',
      'Type either your target Pixel Width or Pixel Height—the matching dimension calculates automatically.',
      'Click any of the Standard Resolutions buttons (720p, 1080p, 1440p, 4K) or copy the dimensions.',
    ],
    examples: [
      {
        title: 'Calculating Vertical 9:16 Resolution for 1080p Reels & Shorts',
        input: 'Ratio: 9:16 | Width: 1080px',
        output: 'Height: 1920px (1080 × 1920, 2.07 Megapixels)',
      },
    ],
    faqs: [
      {
        question: 'What is the standard resolution for YouTube Shorts, Instagram Reels, and TikTok?',
        answer:
          'Vertical short-form videos use a 9:16 aspect ratio, with 1080 × 1920 pixels (Full HD) as the universal standard and 2160 × 3840 pixels for 4K vertical video.',
      },
      {
        question: 'What is the best aspect ratio for Instagram Feed portrait posts?',
        answer:
          'Instagram portrait posts use a 4:5 aspect ratio at 1080 × 1350 pixels, which occupies maximum vertical screen real estate in the mobile feed.',
      },
      {
        question: 'How does the calculator simplify custom pixel dimensions?',
        answer:
          'It computes the greatest common divisor (GCD) of the pixel width and height to display the exact reduced mathematical ratio.',
      },
    ],
    component: AspectRatioCalculatorTool,
  },
  {
    slug: 'srt-to-plain-text',
    name: 'SRT Subtitle Cleaner',
    h1: 'SRT Subtitle Cleaner & Text Extractor',
    shortTitle: 'SRT Subtitle Cleaner',
    targetKeyword: 'SRT Subtitle Cleaner',
    seoTitle: 'SRT Subtitle Cleaner & Text Extractor – Convert SRT to Plain Text | UtilBox',
    category: 'creator-tools',
    icon: Captions,
    description:
      'Strip sequence numbers, timecode lines, and styling tags from .SRT or .VTT subtitle files to extract clean spoken transcripts.',
    keywords: ['srt subtitle cleaner', 'srt to plain text', 'extract transcript from srt', 'remove srt timecodes', 'vtt to text'],
    relatedSlugs: ['script-speaking-time-calculator', 'youtube-timestamp-generator', 'remove-extra-spaces', 'word-character-counter'],
    howToUse: [
      'Open your .srt or .vtt file in any text editor and paste the raw subtitle content into the left box.',
      'Check "Merge caption lines into continuous flowing paragraph" to join fragmented caption lines into readable prose.',
      'Keep "Remove subtitle styling tags" checked to strip <i> and <font> tags.',
      'Click "Copy Clean Transcript" to use the extracted text for blog posts, show notes, or summaries.',
    ],
    examples: [
      {
        title: 'Stripping Timecodes from an SRT Block',
        input: '1\n00:00:00,000 --> 00:00:03,400\nWelcome back to the channel!',
        output: 'Welcome back to the channel!',
      },
    ],
    faqs: [
      {
        question: 'Does this tool support both .SRT and .VTT (WebVTT) subtitle formats?',
        answer:
          'Yes. It automatically strips WEBVTT headers, numeric sequence counters, and both comma-separated (00:00:01,000) and dot-separated (00:00:01.000) timecode intervals.',
      },
      {
        question: 'Can I keep each subtitle line on its own line instead of merging?',
        answer:
          'Yes. Uncheck "Merge caption lines into continuous flowing paragraph" to retain line-by-line dialogue formatting.',
      },
      {
        question: 'Are my subtitle transcripts uploaded anywhere?',
        answer:
          'No. The entire extraction runs locally in your browser via regular expressions.',
      },
    ],
    component: SrtToPlainTextTool,
  },
  {
    slug: 'engagement-rate-calculator',
    name: 'Engagement Rate Calculator',
    h1: 'Social Media Engagement Rate Calculator',
    shortTitle: 'Engagement Rate Calculator',
    targetKeyword: 'Engagement Rate Calculator',
    seoTitle: 'Engagement Rate Calculator – Instagram, LinkedIn, YouTube & TikTok | UtilBox',
    category: 'creator-tools',
    icon: TrendingUp,
    description:
      'Calculate post or profile engagement rate (%) from likes, comments, shares, saves, and total followers or reach.',
    keywords: ['engagement rate calculator', 'social media engagement calculator', 'instagram er formula', 'engagement by reach'],
    relatedSlugs: ['percentage-calculator', 'utm-link-builder', 'social-character-limit-checker', 'profit-margin-calculator'],
    howToUse: [
      'Enter the post’s Likes, Comments, Shares/Reposts, and Saves/Bookmarks.',
      'Select your Calculation Basis: "By Total Followers" or "By Post Reach / Impressions".',
      'Enter the follower count or reach figure to see the exact Engagement Rate percentage and performance tier.',
    ],
    examples: [
      {
        title: 'Calculating Creator Sponsorship Engagement Rate',
        input: 'Likes: 420, Comments: 48, Shares: 35, Saves: 92 | Followers: 12,500',
        output: 'Total Interactions: 595 | Engagement Rate: 4.76% (High Engagement Tier)',
      },
    ],
    faqs: [
      {
        question: 'What is the formula for Social Media Engagement Rate?',
        answer:
          'Engagement Rate = ((Likes + Comments + Shares + Saves) ÷ Total Followers or Reach) × 100.',
      },
      {
        question: 'What is considered a good engagement rate on social media?',
        answer:
          'Across most platforms, an engagement rate between 1% and 3.5% is considered solid/average, 3.5% to 6% is high engagement, and above 6% is exceptional.',
      },
      {
        question: 'When should I calculate Engagement Rate by Reach (ERR) instead of Followers?',
        answer:
          'Use Reach when evaluating how compelling a specific piece of content was to the people who actually saw it in their algorithm feed, regardless of subscriber count.',
      },
    ],
    component: EngagementRateCalculatorTool,
  },
  {
    slug: 'script-speaking-time-calculator',
    name: 'Script Speaking Time Calculator',
    h1: 'Video Script Speaking Time Calculator',
    shortTitle: 'Script Speaking Time',
    targetKeyword: 'Script Speaking Time Calculator',
    seoTitle: 'Script Speaking Time Calculator – Words to Speech Minutes & Seconds | UtilBox',
    category: 'creator-tools',
    icon: Mic,
    description:
      'Estimate voiceover and video script speaking duration in minutes and seconds across slow, conversational, and fast WPM paces.',
    keywords: ['script speaking time calculator', 'words to minutes speech', 'voiceover duration calculator', 'video script timer'],
    relatedSlugs: ['word-character-counter', 'srt-to-plain-text', 'youtube-timestamp-generator', 'aspect-ratio-calculator'],
    howToUse: [
      'Paste your video script, presentation notes, or podcast intro into the script editor.',
      'Select your speaking pace: 125 WPM (Slow), 150 WPM (Conversational), 175 WPM (Energetic Shorts/Reels), or 200 WPM (Fast).',
      'Add optional pause/B-roll buffer seconds to see the exact total runtime in minutes and seconds.',
    ],
    examples: [
      {
        title: 'Timing a 60-Second YouTube Short or Reel Script',
        input: '150 words spoken at 150 WPM conversational pace',
        output: 'Estimated Speaking Time: 1m 0s (01:00)',
      },
    ],
    faqs: [
      {
        question: 'How many words should a 60-second video script be?',
        answer:
          'At a natural conversational pace of 150 words per minute, a 60-second script is approximately 150 words. For fast-paced Shorts or Reels (170–180 WPM), aim for 165–175 words.',
      },
      {
        question: 'How does the B-Roll buffer field work?',
        answer:
          'If your video includes a 5-second intro montage or silent demonstration pauses, enter those extra seconds in the buffer box so they are added to your spoken duration.',
      },
      {
        question: 'What is the average speaking rate for audiobooks and keynotes?',
        answer:
          'Audiobook narrators and keynote speakers typically average 130 to 150 WPM to allow clear articulation and dramatic pauses.',
      },
    ],
    component: ScriptSpeakingTimeCalculatorTool,
  },
  {
    slug: 'utm-link-builder',
    name: 'UTM Link Builder',
    h1: 'UTM Campaign Link Builder',
    shortTitle: 'UTM Link Builder',
    targetKeyword: 'UTM Link Builder',
    seoTitle: 'UTM Link Builder – Free Campaign URL Parameter Generator | UtilBox',
    category: 'creator-tools',
    icon: Share2,
    description:
      'Generate properly URL-encoded campaign tracking links with utm_source, utm_medium, utm_campaign, utm_term, and utm_content.',
    keywords: ['utm link builder', 'campaign url builder', 'utm parameter generator', 'marketing link tracker'],
    relatedSlugs: ['url-slug-generator', 'engagement-rate-calculator', 'description-fold-previewer', 'find-and-replace-text'],
    howToUse: [
      'Enter your target landing page URL in the Website Destination URL field.',
      'Fill in utm_source (e.g., youtube, newsletter), utm_medium (e.g., social, email, cpc), and utm_campaign (e.g., spring_launch).',
      'Optionally add utm_content or utm_term to differentiate A/B links or paid keywords.',
      'Click "Copy Full UTM URL" to copy the properly encoded tracking link.',
    ],
    examples: [
      {
        title: 'Tracking Clicks from a YouTube Video Description',
        input: 'URL: https://utilbox.fsite.workers.dev/ | source: youtube | medium: video_desc | campaign: launch_2026',
        output: 'https://utilbox.fsite.workers.dev/?utm_source=youtube&utm_medium=video_desc&utm_campaign=launch_2026',
      },
    ],
    faqs: [
      {
        question: 'Are spaces and special characters in UTM parameters automatically encoded?',
        answer:
          'Yes. Our builder uses the native browser URLSearchParams API, ensuring spaces and special symbols are safely percent-encoded without breaking existing query parameters.',
      },
      {
        question: 'What is the difference between utm_source and utm_medium?',
        answer:
          'utm_source identifies the specific platform sending traffic (such as "google", "linkedin", or "weekly_digest"), while utm_medium identifies the general channel category (such as "cpc", "social", or "email").',
      },
      {
        question: 'What if my destination URL already has query parameters like ?id=42?',
        answer:
          'The builder preserves all existing query parameters on your URL and cleanly appends the UTM parameters with an ampersand (&).',
      },
    ],
    component: UtmLinkBuilderTool,
  },

  // ==================== CATEGORY 3: CALCULATORS (21-30) ====================
  {
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    h1: 'Free Discount Calculator Online',
    shortTitle: 'Discount Calculator',
    targetKeyword: 'Discount Calculator',
    seoTitle: 'Discount Calculator – Free Stacked Sale & Final Price Calculator | UtilBox',
    category: 'calculators',
    popular: true,
    icon: BadgePercent,
    description:
      'Calculate final payable price, total savings, and effective discount percentage from single or stacked percentage and flat discounts.',
    keywords: ['discount calculator', 'sale price calculator', 'stacked discount calculator', 'double discount calculator', 'percent off calculator'],
    relatedSlugs: ['gst-calculator', 'profit-margin-calculator', 'percentage-calculator', 'split-bill-calculator'],
    howToUse: [
      'Enter the Original Listed Price of the item or service.',
      'Input the Primary Discount (%) and, if applicable, a Stacked Secondary Discount (%) such as "20% off + extra 10% off".',
      'Add any extra flat coupon deduction or sales tax percentage to see your exact Final Payable Price and total savings.',
    ],
    examples: [
      {
        title: 'Calculating a Stacked "25% Off + Extra 10% Off" Retail Sale',
        input: 'Original Price: 4,000 | Primary Discount: 25% | Secondary Discount: 10%',
        output: 'After 25%: 3,000 | After extra 10%: 2,700 | Total Saved: 1,300 (32.5% effective discount)',
      },
    ],
    faqs: [
      {
        question: 'Why is a stacked "20% + 10% off" discount equal to 28% off instead of 30%?',
        answer:
          'In retail promotions, the second discount is applied to the already-reduced subtotal rather than the original price. Taking 10% off the remaining 80% equals an additional 8% off the original price (20% + 8% = 28%).',
      },
      {
        question: 'In what order are percentage discounts, flat coupons, and tax applied?',
        answer:
          'Percentage discounts are applied first sequentially, followed by flat coupon deductions, and finally any optional sales tax is calculated on the discounted subtotal.',
      },
      {
        question: 'Does this calculator work with any currency?',
        answer:
          'Yes. The math is currency-agnostic and works identically for INR, USD, EUR, GBP, or any decimal currency.',
      },
    ],
    component: DiscountCalculatorTool,
  },
  {
    slug: 'gst-calculator',
    name: 'GST Calculator India',
    h1: 'GST Calculator India – Add & Remove GST',
    shortTitle: 'GST Calculator India',
    targetKeyword: 'GST Calculator India',
    seoTitle: 'GST Calculator India – Add & Remove GST (CGST, SGST & IGST) | UtilBox',
    category: 'calculators',
    popular: true,
    icon: ReceiptIndianRupee,
    description:
      'Add GST to net prices (Exclusive) or extract base price and tax from gross invoice totals (Inclusive) with Intra-State (CGST + SGST) and Inter-State (IGST) breakdowns across 0%, 3%, 5%, 12%, 18%, and 28% slabs.',
    keywords: ['gst calculator india', 'add and remove gst', 'cgst sgst igst calculator', 'reverse gst calculator', 'gst inclusive exclusive calculator'],
    relatedSlugs: ['discount-calculator', 'profit-margin-calculator', 'percentage-calculator', 'freelance-hourly-rate-calculator'],
    howToUse: [
      'Choose "Add GST (Exclusive)" to add tax on top of a pre-tax base amount, or "Remove GST (Inclusive)" to reverse-calculate the net base price and tax embedded inside an inclusive invoice total.',
      'Select your Supply Type: "Intra-State (CGST+SGST)" for transactions within the same Indian state, or "Inter-State (IGST)" for transactions across two different states.',
      'Click an Indian GST slab preset (0%, 3%, 5%, 12%, 18%, or 28%) or type a custom percentage.',
      'Review the Net Taxable Base Price, CGST + SGST (50/50 split) or IGST amount, and Gross Invoice Total, then click "Copy GST Invoice Summary".',
    ],
    examples: [
      {
        title: 'Intra-State vs Inter-State Breakdown on ₹25,000 Inclusive of 18% GST',
        input: 'Mode: Remove GST (Inclusive) | Gross Amount: ₹25,000 | Slab: 18%',
        output:
          'Net Base Price: ₹21,186.44 | Total GST: ₹3,813.56\nIntra-State: CGST (9%) = ₹1,906.78 + SGST (9%) = ₹1,906.78\nInter-State: IGST (18%) = ₹3,813.56',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between Intra-State (CGST + SGST) and Inter-State (IGST) in India?',
        answer:
          'When the supplier and buyer are located within the same state (Intra-State supply), GST is split equally 50/50 between Central GST (CGST) and State GST (SGST)—for example, an 18% slab is charged as 9% CGST + 9% SGST. When goods or services move from one state to another (Inter-State supply), the full tax rate is collected under a single head called Integrated GST (IGST) at 18%.',
      },
      {
        question: 'How do you reverse-calculate (remove) GST from a GST-inclusive amount?',
        answer:
          'To extract GST from an inclusive price, divide the Gross Invoice Amount by (1 + GST Rate / 100). At 18% GST, Net Base Price = Gross Amount ÷ 1.18, and GST Amount = Gross Amount - Net Base Price. Simply subtracting 18% of the gross total is a common billing error.',
      },
      {
        question: 'Which goods and services fall under the 5%, 12%, 18%, and 28% GST slabs in India?',
        answer:
          '5% applies to essential packaged foods, domestic LPG, and economy transport; 12% applies to processed foods, mobile phones, and business-class air travel; 18% is the standard slab for IT/software services, freelancing, electronics, telecom, and most commercial services; 28% applies to automobiles, aerated beverages, cement, and luxury hotels (plus 3% special slab for gold and precious jewellery).',
      },
    ],
    component: GstCalculatorTool,
  },
  {
    slug: 'profit-margin-calculator',
    name: 'Profit Margin Calculator',
    h1: 'Profit Margin & Markup Calculator',
    shortTitle: 'Profit Margin Calculator',
    targetKeyword: 'Profit Margin Calculator',
    seoTitle: 'Profit Margin Calculator – Gross Margin & Markup Percentage | UtilBox',
    category: 'calculators',
    icon: ChartNoAxesCombined,
    description:
      'Compute gross profit margin percentage, markup percentage, unit profit, and batch net profit from cost and selling price.',
    keywords: ['profit margin calculator', 'markup vs margin calculator', 'gross margin formula', 'selling price profit calculator'],
    relatedSlugs: ['discount-calculator', 'gst-calculator', 'percentage-calculator', 'freelance-hourly-rate-calculator'],
    howToUse: [
      'Enter your Unit Cost Price (COGS) and Unit Selling Price (Revenue).',
      'Optionally enter the Quantity / Units Sold to compute total batch profit.',
      'Compare your Gross Profit Margin (%) and Markup Percentage (%) side-by-side.',
    ],
    examples: [
      {
        title: 'Comparing Margin vs. Markup on an Item Costing 600 Sold for 1,000',
        input: 'Cost Price: 600 | Selling Price: 1,000',
        output: 'Unit Profit: 400 | Gross Profit Margin: 40.00% | Markup: 66.67%',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between Profit Margin and Markup?',
        answer:
          'Profit Margin expresses profit as a percentage of Selling Price ((Profit ÷ Selling Price) × 100), whereas Markup expresses profit as a percentage of Cost Price ((Profit ÷ Cost Price) × 100).',
      },
      {
        question: 'Can Gross Profit Margin ever exceed 100%?',
        answer:
          'No. Because cost is non-negative, gross profit margin cannot exceed 100%, whereas markup percentage can be 100%, 200%, or higher.',
      },
      {
        question: 'What happens if the Selling Price is lower than the Cost Price?',
        answer:
          'The calculator safely displays the negative profit (loss), negative margin percentage, and negative markup.',
      },
    ],
    component: ProfitMarginCalculatorTool,
  },
  {
    slug: 'loan-prepayment-calculator',
    name: 'Loan Prepayment Calculator',
    h1: 'Loan Prepayment & Extra EMI Calculator',
    shortTitle: 'Loan Prepayment Calculator',
    targetKeyword: 'Loan Prepayment Calculator',
    seoTitle: 'Loan Prepayment Calculator – Extra EMI & Interest Saved Simulator | UtilBox',
    category: 'calculators',
    icon: Landmark,
    description:
      'Simulate how extra monthly EMI payments or one-time lump-sum prepayments reduce total loan interest and shorten your tenure.',
    keywords: ['loan prepayment calculator', 'extra emi calculator', 'home loan early payoff calculator', 'loan interest saved calculator'],
    relatedSlugs: ['percentage-calculator', 'gst-calculator', 'date-difference-calculator', 'freelance-hourly-rate-calculator'],
    howToUse: [
      'Enter your Loan Principal Amount, Annual Interest Rate (%), and Loan Tenure in years.',
      'Add an Extra Monthly Prepayment amount and/or a One-Time Lump-Sum Prepayment.',
      'Review your Standard Monthly EMI, Total Interest Saved, and exact number of months shaved off your loan tenure.',
    ],
    examples: [
      {
        title: 'Prepaying 5,000 Extra per Month on a 25,00,000 Loan at 9% for 20 Years',
        input: 'Principal: 2,500,000 | Rate: 9% | Tenure: 20 yrs | Extra Monthly: 5,000',
        output: 'Standard EMI: 22,493 | Saves over 11,80,000 in interest and closes the loan 79 months (6.5+ years) early.',
      },
    ],
    faqs: [
      {
        question: 'Why do extra monthly prepayments save so much interest on long-term loans?',
        answer:
          'Every extra dollar or rupee paid above your regular EMI goes 100% toward reducing the principal balance immediately, which prevents interest from compounding on that principal for the remainder of the loan.',
      },
      {
        question: 'Is it better to reduce EMI or reduce loan tenure when making a prepayment?',
        answer:
          'Keeping your monthly payment high and reducing the loan tenure saves dramatically more total interest than keeping the tenure fixed and lowering the EMI.',
      },
      {
        question: 'How does the simulator apply the one-time lump-sum prepayment?',
        answer:
          'It deducts the lump-sum prepayment directly from the opening principal balance and amortizes the remaining balance month-by-month with any extra monthly payments.',
      },
    ],
    component: LoanPrepaymentCalculatorTool,
  },
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    h1: 'Online Percentage & Marks Calculator',
    shortTitle: 'Percentage Calculator',
    targetKeyword: 'Percentage Calculator',
    seoTitle: 'Percentage Calculator – Online Percentage & Exam Marks Calculator | UtilBox',
    category: 'calculators',
    popular: true,
    icon: Percent,
    description:
      'Solve X% of Y, exam marks percentage (X out of Y), and percentage increase or decrease in one instant multi-mode workspace.',
    keywords: ['percentage calculator', 'exam marks percentage calculator', 'percent change calculator', 'percentage increase decrease'],
    relatedSlugs: ['cgpa-to-percentage', 'discount-calculator', 'gst-calculator', 'profit-margin-calculator'],
    howToUse: [
      'Use Row 1 to find what a given percentage of any number equals (e.g., 18% of 2,500).',
      'Use Row 2 to compute exam score percentages or ratio shares (e.g., 432 marks out of 500).',
      'Use Row 3 to compute percentage increase (+) or decrease (-) from an initial value to a final value.',
    ],
    examples: [
      {
        title: 'Calculating Exam Score Percentage & Growth Rate',
        input: 'Marks: 465 out of 500 | Growth: 800 to 1,040',
        output: 'Exam Percentage: 93.00% | Growth Change: +30.00%',
      },
    ],
    faqs: [
      {
        question: 'How do I calculate my exam marks percentage?',
        answer:
          'Divide your obtained marks by the maximum total marks and multiply by 100. Enter your obtained score and total marks in the second card for an instant result.',
      },
      {
        question: 'What is the formula for percentage increase or decrease?',
        answer:
          'Percentage Change = ((New Value - Old Value) ÷ |Old Value|) × 100. A positive result indicates an increase, while a negative result indicates a decrease.',
      },
      {
        question: 'Does the calculator handle decimal inputs and zero safely?',
        answer:
          'Yes. All fields accept decimals, and division-by-zero edge cases are safely guarded to return 0.00% rather than NaN.',
      },
    ],
    component: PercentageCalculatorTool,
  },
  {
    slug: 'cgpa-to-percentage',
    name: 'CGPA to Percentage Converter',
    h1: 'CGPA to Percentage Converter',
    shortTitle: 'CGPA to Percentage',
    targetKeyword: 'CGPA to Percentage Converter',
    seoTitle: 'CGPA to Percentage Converter – 9.5x, 10x & Custom Scale | UtilBox',
    category: 'calculators',
    icon: GraduationCap,
    description:
      'Convert CGPA to percentage and percentage to CGPA using 9.5x (CBSE/UGC), 10x, 9.0x, or any custom university grading scale.',
    keywords: ['cgpa to percentage converter', 'percentage to cgpa', '9.5 multiplier cgpa', 'cbse cgpa converter', 'university grade converter'],
    relatedSlugs: ['percentage-calculator', 'age-calculator', 'date-difference-calculator', 'word-character-counter'],
    howToUse: [
      'Choose conversion direction: "CGPA → Percentage" or "Percentage → CGPA".',
      'Enter your CGPA (on a 10-point scale) or your percentage score.',
      'Select your board or university multiplier preset (9.5x, 10x, 9.0x) or type a custom multiplier.',
      'Copy the converted result and formula.',
    ],
    examples: [
      {
        title: 'Converting an 8.6 CGPA on the Standard 9.5x Scale',
        input: 'CGPA: 8.6 | Multiplier: 9.5x',
        output: '8.6 × 9.5 = 81.70%',
      },
    ],
    faqs: [
      {
        question: 'Why is 9.5 used as the standard CGPA to percentage multiplier?',
        answer:
          'CBSE and many UGC-affiliated universities use 9.5 because the average percentage of high-scoring students in the 91–100 (A1 grade, 10 grade point) bracket is 95%, yielding 95 ÷ 10 = 9.5.',
      },
      {
        question: 'When should I use the 10x multiplier instead of 9.5x?',
        answer:
          'Several engineering universities and autonomous institutes specify a direct 10x conversion formula on their official transcript back-pages. Always match your institution’s stated multiplier.',
      },
      {
        question: 'Can I convert my percentage back into a 10-point CGPA?',
        answer:
          'Yes. Switch the toggle at the top to "Percentage → CGPA" to divide your percentage by the selected scale factor.',
      },
    ],
    component: CgpaToPercentageTool,
  },
  {
    slug: 'age-calculator',
    name: 'Age Calculator',
    h1: 'Exact Age & Next Birthday Calculator',
    shortTitle: 'Exact Age Calculator',
    targetKeyword: 'Age Calculator',
    seoTitle: 'Age Calculator – Exact Age in Years, Months & Days + Next Birthday | UtilBox',
    category: 'calculators',
    icon: Cake,
    description:
      'Calculate exact chronological age in years, months, days, total weeks, and total days lived, plus a countdown to your next birthday.',
    keywords: ['age calculator', 'exact age in years months days', 'next birthday countdown', 'chronological age calculator'],
    relatedSlugs: ['date-difference-calculator', 'cgpa-to-percentage', 'percentage-calculator', 'split-bill-calculator'],
    howToUse: [
      'Select your Date of Birth using the date picker.',
      'Keep the Target Date set to today or choose any future/past cutoff date (such as an exam eligibility cutoff date).',
      'View your exact age in Years, Months, and Days, total days lived, and the day of the week of your next birthday.',
    ],
    examples: [
      {
        title: 'Checking Exact Age for Exam or Official Application Cutoffs',
        input: 'DOB: 1998-06-15 | Target Date: 2026-12-01',
        output: 'Exact Age: 28 Years, 5 Months, 16 Days (10,396 total days)',
      },
    ],
    faqs: [
      {
        question: 'Does the age calculator account for leap years and varying month lengths?',
        answer:
          'Yes. Calendar calculations use exact month-day boundaries (28, 29, 30, or 31 days per month) and include every leap year February 29th between the two dates.',
      },
      {
        question: 'Can I check how old I will be on a specific future date?',
        answer:
          'Yes. Change the "Age at Date" field to any future year, month, and day to verify your exact age on that cutoff date.',
      },
      {
        question: 'Does it show what day of the week my next birthday falls on?',
        answer:
          'Yes. The Next Birthday Countdown card displays both the remaining days and the exact weekday of your upcoming birthday.',
      },
    ],
    component: AgeCalculatorTool,
  },
  {
    slug: 'date-difference-calculator',
    name: 'Date Difference Calculator',
    h1: 'Date Difference & Working Days Calculator',
    shortTitle: 'Date Difference Calculator',
    targetKeyword: 'Date Difference Calculator',
    seoTitle: 'Date Difference Calculator – Working Days & Calendar Days Between Dates | UtilBox',
    category: 'calculators',
    icon: CalendarRange,
    description:
      'Count exact calendar days, business/working days, weekend days, and weeks between any two dates with 5-day or 6-day workweek modes.',
    keywords: ['date difference calculator', 'working days calculator', 'business days between dates', 'days between two dates'],
    relatedSlugs: ['age-calculator', 'freelance-hourly-rate-calculator', 'loan-prepayment-calculator', 'script-speaking-time-calculator'],
    howToUse: [
      'Pick a Start Date and an End Date.',
      'Check "Include end date in count (+1 day)" if both the start and end dates are inclusive working days.',
      'Choose between a 5-day workweek (Saturday & Sunday off) or a 6-day workweek (Sunday only off).',
      'Review the exact Working Days, Calendar Days, Weekend Days, and Total Weeks.',
    ],
    examples: [
      {
        title: 'Counting Billable Weekdays in Q1 2026',
        input: 'Start: 2026-01-01 | End: 2026-03-31 (Inclusive, Sat & Sun Off)',
        output: '90 Calendar Days | 64 Working Days | 26 Weekend Days',
      },
    ],
    faqs: [
      {
        question: 'When should I check "Include end date in count"?',
        answer:
          'If you are calculating the duration of a leave request or project sprint that starts on Monday morning and finishes at the end of Friday, checking inclusive mode counts both Monday and Friday (5 days instead of 4).',
      },
      {
        question: 'How does the 6-day workweek option work?',
        answer:
          'Selecting "Sunday Only Off" counts Mondays through Saturdays as working days and excludes only Sundays.',
      },
      {
        question: 'What if I enter an End Date earlier than the Start Date?',
        answer:
          'The calculator automatically computes the absolute interval between the two dates so you never get negative day counts.',
      },
    ],
    component: DateDifferenceCalculatorTool,
  },
  {
    slug: 'split-bill-calculator',
    name: 'Split Bill Calculator',
    h1: 'Split Bill & Group Expense Calculator',
    shortTitle: 'Split Bill Calculator',
    targetKeyword: 'Split Bill Calculator',
    seoTitle: 'Split Bill Calculator – Tip & Group Expense Splitter | UtilBox',
    category: 'calculators',
    icon: Users,
    description:
      'Divide restaurant bills, travel tabs, or shared household expenses evenly across any group size with tip and service charge percentages.',
    keywords: ['split bill calculator', 'tip calculator', 'divide expense among friends', 'per person bill calculator'],
    relatedSlugs: ['discount-calculator', 'gst-calculator', 'percentage-calculator', 'date-difference-calculator'],
    howToUse: [
      'Enter the Subtotal Bill Amount.',
      'Select a quick Tip / Service Charge percentage (0%, 5%, 10%, 15%) or enter a custom tip percentage.',
      'Set the Number of People sharing the bill to see the exact per-person payment and tip breakdown.',
    ],
    examples: [
      {
        title: 'Splitting a Dinner Bill Among 4 Friends with 10% Service Charge',
        input: 'Bill: 3,600 | Tip: 10% | People: 4',
        output: 'Total Bill: 3,960.00 | Each Person Pays: 990.00 (includes 90.00 tip)',
      },
    ],
    faqs: [
      {
        question: 'Can I calculate a bill split with zero tip?',
        answer:
          'Yes. Click the 0% button to divide the exact subtotal evenly across your group without adding any tip or service charge.',
      },
      {
        question: 'Does the calculator show how much tip each individual is contributing?',
        answer:
          'Yes. Directly beneath the per-person total, we display the exact tip share included per person.',
      },
      {
        question: 'Can I copy a text summary to paste into our group chat?',
        answer:
          'Yes. Click "Copy Split Breakdown" to copy a one-line summary ready to share on WhatsApp, iMessage, or Slack.',
      },
    ],
    component: SplitBillCalculatorTool,
  },
  {
    slug: 'freelance-hourly-rate-calculator',
    name: 'Freelance Hourly Rate Calculator',
    h1: 'Freelance Hourly Rate Calculator',
    shortTitle: 'Freelance Hourly Rate',
    targetKeyword: 'Freelance Hourly Rate Calculator',
    seoTitle: 'Freelance Hourly Rate Calculator – Consulting Day & Hour Pricing | UtilBox',
    category: 'calculators',
    icon: BriefcaseBusiness,
    description:
      'Calculate your minimum sustainable freelance hourly and day rate from target take-home income, tax/overhead buffer, and billable hours.',
    keywords: ['freelance hourly rate calculator', 'consulting day rate calculator', 'billable hours calculator', 'freelancer pricing tool'],
    relatedSlugs: ['profit-margin-calculator', 'gst-calculator', 'date-difference-calculator', 'loan-prepayment-calculator'],
    howToUse: [
      'Enter your Desired Annual Take-Home (Net Income) after taxes and business expenses.',
      'Set a Tax & Business Overhead Buffer (%)—typically 25% to 35% to cover taxes, software, health insurance, and equipment.',
      'Enter your realistic Working Weeks per Year (e.g., 46 weeks after vacation/holidays) and Billable Client Hours per Week.',
      'Review your Recommended Minimum Hourly Rate and Full-Day (8h) Rate.',
    ],
    examples: [
      {
        title: 'Pricing Consulting Hours for an 85,000 Net Income Goal',
        input: 'Net Goal: 85,000 | Tax/Overhead Buffer: 30% | 46 Weeks × 25 Billable Hrs/Wk (1,150 hrs)',
        output: 'Required Gross: 121,429 | Minimum Hourly Rate: 105.59/hr | Day Rate: 845/day',
      },
    ],
    faqs: [
      {
        question: 'Why shouldn’t freelancers divide their desired salary by 2,080 hours (40 hrs × 52 weeks)?',
        answer:
          'Independent freelancers spend 30% to 40% of their workweek on non-billable tasks like client proposals, invoicing, marketing, and admin, plus vacation and sick days. Using realistic billable hours (e.g., 25 hrs/week × 46 weeks = 1,150 hours) prevents underpricing.',
      },
      {
        question: 'How is the Tax & Business Overhead Buffer calculated?',
        answer:
          'We calculate Required Gross Revenue = Target Net Income ÷ (1 - Buffer% / 100) so that after deducting your tax and overhead percentage from gross revenue, you still keep your full target net income.',
      },
      {
        question: 'How is the Full-Day Rate computed?',
        answer:
          'The Full-Day Rate multiplies your recommended hourly rate by 8 billable hours.',
      },
    ],
    component: FreelanceHourlyRateCalculatorTool,
  },

  // ==================== NEW 20 HIGH-DEMAND TOOLS (31-50) ====================
  // --- PDF & IMAGE TOOLS (31-38) ---
  {
    slug: 'merge-pdf',
    name: 'Merge PDF Online',
    h1: 'Merge PDF Files Online in Your Browser',
    shortTitle: 'Merge PDF Online',
    targetKeyword: 'Merge PDF Online',
    seoTitle: 'Merge PDF Online – Combine Multiple PDF Files Locally | UtilBox',
    category: 'pdf-image-tools',
    popular: true,
    featuredOnHome: true,
    icon: Files,
    description:
      'Combine and reorder multiple PDF documents into a single merged PDF file 100% locally in your browser without uploading files to any server.',
    keywords: ['merge pdf', 'combine pdf files', 'join pdf online', 'client side pdf merger', 'private pdf combiner'],
    relatedSlugs: ['compress-pdf', 'jpg-to-pdf', 'pdf-to-jpg', 'compress-image'],
    howToUse: [
      'Click "Add PDF Files" to select two or more PDF files from your device, or click "Load Sample" to test with generated sample PDFs.',
      'Use the Up and Down arrows next to each file to arrange the exact page order.',
      'Click "Merge & Download PDF" to combine all pages into a single unified PDF document locally.',
    ],
    examples: [
      {
        title: 'Combining Signed Contract Cover & Terms into One PDF',
        input: 'File 1: Contract-Cover.pdf (1 page) + File 2: Terms-Appendix.pdf (2 pages)',
        output: 'Merged-UtilBox-2-Files.pdf (3 total pages, 100% local in-browser merge)',
      },
    ],
    faqs: [
      {
        question: 'Are my confidential PDF files uploaded to an external server when merging?',
        answer:
          'No. UtilBox merges your PDF files directly inside your browser memory using client-side JavaScript (pdf-lib). Your documents never leave your device.',
      },
      {
        question: 'Can I change the order of PDF files before merging?',
        answer:
          'Yes. Use the Up and Down buttons beside each file in the queue to reorder documents before clicking "Merge & Download PDF".',
      },
      {
        question: 'Is there a watermark added to the merged PDF?',
        answer:
          'Never. All merged PDFs are clean, unwatermarked, and preserve original page dimensions and vector text.',
      },
    ],
    component: MergePdfTool,
  },
  {
    slug: 'compress-pdf',
    name: 'Compress PDF Size',
    h1: 'Compress PDF File Size Online Locally',
    shortTitle: 'Compress PDF Size',
    targetKeyword: 'Compress PDF Size',
    seoTitle: 'Compress PDF Size – Reduce PDF File Size in Your Browser | UtilBox',
    category: 'pdf-image-tools',
    popular: true,
    featuredOnHome: true,
    icon: FileDown,
    description:
      'Optimize PDF structure, pack object streams, and strip redundant document metadata locally in your browser to reduce PDF file size.',
    keywords: ['compress pdf', 'reduce pdf size', 'shrink pdf file', 'optimize pdf online', 'strip pdf metadata'],
    relatedSlugs: ['merge-pdf', 'jpg-to-pdf', 'pdf-to-jpg', 'compress-image'],
    howToUse: [
      'Select a PDF file from your computer or load the built-in multi-page sample PDF.',
      'Keep "Strip redundant document metadata" checked to remove bulky producer headers and unused objects.',
      'Download your optimized, stream-compressed PDF immediately.',
    ],
    examples: [
      {
        title: 'Optimizing a Multi-Page Report PDF for Email Attachment',
        input: 'Sample-Report-Uncompressed.pdf (with verbose metadata & uncompressed streams)',
        output: 'Compressed object-stream PDF ready for instant download',
      },
    ],
    faqs: [
      {
        question: 'How does browser-based PDF compression reduce file size?',
        answer:
          'It rebuilds the PDF cross-reference table using compressed PDF 1.5+ object streams, removes orphaned objects from previous edits, and strips non-essential metadata headers.',
      },
      {
        question: 'Does this PDF compressor degrade text sharpness?',
        answer:
          'No. Vector fonts and text layers remain 100% sharp and selectable because structural stream compression is lossless.',
      },
      {
        question: 'Can I compress sensitive tax or banking PDFs safely?',
        answer:
          'Yes. Everything runs offline inside your browser tab with zero server uploads.',
      },
    ],
    component: CompressPdfTool,
  },
  {
    slug: 'jpg-to-pdf',
    name: 'JPG to PDF Converter',
    h1: 'JPG to PDF Converter (Combine Images into PDF)',
    shortTitle: 'JPG to PDF Converter',
    targetKeyword: 'JPG to PDF Converter',
    seoTitle: 'JPG to PDF Converter – Convert Images to PDF Locally | UtilBox',
    category: 'pdf-image-tools',
    popular: true,
    icon: FileImage,
    description:
      'Convert one or multiple JPG and PNG images into a clean, print-ready A4, Letter, or auto-fit PDF document locally in your browser.',
    keywords: ['jpg to pdf', 'image to pdf converter', 'combine photos into pdf', 'receipts to pdf', 'png to pdf'],
    relatedSlugs: ['pdf-to-jpg', 'merge-pdf', 'compress-pdf', 'compress-image'],
    howToUse: [
      'Click "Add JPG / PNG Images" to select one or more photos or scanned pages.',
      'Choose your Page Size (A4, US Letter, or Auto-Fit to Image) and margin preference.',
      'Click "Download PDF" to generate a multi-page PDF with one image centered on each page.',
    ],
    examples: [
      {
        title: 'Converting Scanned Receipt Photos into an A4 Expense PDF',
        input: '2 JPG receipt images | Page Size: A4 Portrait | Margin: 24 pt',
        output: 'Images-to-PDF-2p.pdf (2 pages, auto-scaled and centered)',
      },
    ],
    faqs: [
      {
        question: 'Can I combine multiple JPG images into a single PDF file?',
        answer:
          'Yes. Add as many JPG or PNG images as you need; each image is placed on its own page in the order displayed.',
      },
      {
        question: 'What is the difference between A4 and Fit to Image mode?',
        answer:
          'A4 and US Letter standardize every page to official print dimensions with optional margins, whereas Fit to Image sizes each PDF page to match the exact pixel dimensions of the source photo.',
      },
      {
        question: 'Are my photos uploaded anywhere during conversion?',
        answer:
          'No. Images are embedded into the PDF container directly in your browser using HTML5 Canvas and pdf-lib.',
      },
    ],
    component: JpgToPdfTool,
  },
  {
    slug: 'pdf-to-jpg',
    name: 'PDF to JPG Converter',
    h1: 'PDF to JPG Converter & Page Inspector',
    shortTitle: 'PDF to JPG Converter',
    targetKeyword: 'PDF to JPG Converter',
    seoTitle: 'PDF to JPG Converter – Export PDF Pages as High-Res JPG Images | UtilBox',
    category: 'pdf-image-tools',
    icon: Images,
    description:
      'Inspect every page of a PDF file and export high-resolution JPG image sheets locally in your browser with customizable JPEG quality.',
    keywords: ['pdf to jpg', 'convert pdf to image', 'save pdf page as jpg', 'pdf page extractor'],
    relatedSlugs: ['jpg-to-pdf', 'merge-pdf', 'compress-pdf', 'png-to-jpg'],
    howToUse: [
      'Upload any PDF file from your device or click "Load Sample" to inspect a sample multi-page document.',
      'Adjust the JPG Quality slider (50% to 100%) to balance image sharpness and file size.',
      'Click "Export JPG" on any individual page card to download a high-resolution JPG image.',
    ],
    examples: [
      {
        title: 'Exporting a PDF Cover Page as a High-Resolution JPG',
        input: 'Sample-Presentation.pdf (Page 1, 595 × 842 pt) at 92% JPG Quality',
        output: 'Sample-Presentation-Page-1.jpg (1190 × 1684 px high-DPI JPEG)',
      },
    ],
    faqs: [
      {
        question: 'Does this tool inspect real page dimensions from my uploaded PDF?',
        answer:
          'Yes. It parses the exact PDF page tree, dimensions, and orientation of every page in your file locally.',
      },
      {
        question: 'Can I adjust the JPEG compression quality before downloading?',
        answer:
          'Yes. Use the JPG Quality slider between 50% and 100% before clicking Export JPG.',
      },
      {
        question: 'Is my PDF document kept private?',
        answer:
          '100% private. The PDF file is read locally via the browser FileReader API and never transmitted over the network.',
      },
    ],
    component: PdfToJpgTool,
  },
  {
    slug: 'compress-image',
    name: 'Compress Image (JPG & PNG)',
    h1: 'Compress Image Online (JPG, PNG & WebP)',
    shortTitle: 'Compress Image',
    targetKeyword: 'Compress Image',
    seoTitle: 'Compress Image Online – Reduce JPG & PNG File Size Locally | UtilBox',
    category: 'pdf-image-tools',
    popular: true,
    featuredOnHome: true,
    icon: ImageDown,
    description:
      'Reduce JPG, PNG, and WebP image file sizes by up to 80% directly in your browser with live before/after size comparison and quality controls.',
    keywords: ['compress image', 'reduce image file size', 'jpg compressor', 'png optimizer', 'shrink photo size for web'],
    relatedSlugs: ['resize-image', 'png-to-jpg', 'jpg-to-png', 'compress-pdf'],
    howToUse: [
      'Select any JPG, PNG, or WebP image from your device or click "Load Sample".',
      'Slide the Compression Quality bar (10% to 98%) and choose your target output format (JPEG or WebP).',
      'Compare the Original Size vs Compressed Size and percentage saved, then click "Download Compressed Image".',
    ],
    examples: [
      {
        title: 'Shrinking a High-Res 1200×800 Photo for Fast Website Loading',
        input: 'Original PNG/JPG Image (480 KB) → 75% Quality JPEG',
        output: 'Compressed Image: ~88 KB (81.6% smaller with visually crisp quality)',
      },
    ],
    faqs: [
      {
        question: 'What quality percentage gives the best balance of size and clarity?',
        answer:
          'A quality setting between 70% and 82% typically reduces image file weight by 60%–80% with virtually no visible loss on web and mobile screens.',
      },
      {
        question: 'Why does converting PNG to JPEG or WebP save so much space?',
        answer:
          'Photographic PNGs store uncompressed lossless pixel data. Encoding them as 75%–80% JPEG or WebP applies perceptual quantization that dramatically shrinks file size.',
      },
      {
        question: 'Are my personal photos uploaded to any cloud server?',
        answer:
          'Never. Compression uses your browser’s hardware-accelerated HTML5 Canvas encoder locally on your device.',
      },
    ],
    component: CompressImageTool,
  },
  {
    slug: 'resize-image',
    name: 'Resize Image Online',
    h1: 'Resize Image by Exact Pixels & Aspect Ratio',
    shortTitle: 'Resize Image',
    targetKeyword: 'Resize Image Online',
    seoTitle: 'Resize Image Online – Change Photo Dimensions in Pixels Locally | UtilBox',
    category: 'pdf-image-tools',
    popular: true,
    featuredOnHome: true,
    icon: Scaling,
    description:
      'Resize JPG, PNG, and WebP images to exact pixel dimensions with optional aspect-ratio locking and one-click HD/social presets.',
    keywords: ['resize image online', 'change image dimensions', 'photo resizer in pixels', 'aspect ratio image resizer'],
    relatedSlugs: ['compress-image', 'aspect-ratio-calculator', 'png-to-jpg', 'jpg-to-png'],
    howToUse: [
      'Upload an image from your device or click "Load Sample".',
      'Keep "Lock aspect ratio" enabled so changing Width automatically scales Height proportionally (or uncheck it for custom dimensions).',
      'Or click a quick preset (50%, 75%, 1920px HD, 1080px Square) and download your resized image.',
    ],
    examples: [
      {
        title: 'Downscaling a 1600×1000 Banner to 800×500 (50% Scale)',
        input: 'Source: 1600 × 1000 px (Aspect Ratio Locked) → Width set to 800 px',
        output: 'Resized Output: 800 × 500 px PNG/JPG ready for instant download',
      },
    ],
    faqs: [
      {
        question: 'How do I prevent my image from looking stretched when resizing?',
        answer:
          'Keep the "Lock aspect ratio" checkbox enabled. Whenever you type a new Width, the Height automatically recalculates to preserve the original proportions.',
      },
      {
        question: 'Does the tool use high-quality image interpolation?',
        answer:
          'Yes. We enable high-quality bicubic smoothing (`imageSmoothingQuality = "high"`) on the HTML5 Canvas before rendering the resized output.',
      },
      {
        question: 'What formats can I resize?',
        answer:
          'You can upload and resize any standard browser image format including JPG, PNG, and WebP.',
      },
    ],
    component: ResizeImageTool,
  },
  {
    slug: 'png-to-jpg',
    name: 'PNG to JPG Converter',
    h1: 'PNG to JPG Converter (With Transparency Fill)',
    shortTitle: 'PNG to JPG Converter',
    targetKeyword: 'PNG to JPG Converter',
    seoTitle: 'PNG to JPG Converter – Convert Transparent PNG to JPEG Locally | UtilBox',
    category: 'pdf-image-tools',
    icon: RefreshCw,
    description:
      'Convert transparent or heavy PNG images to lightweight JPG format locally in your browser with customizable background fill color and quality.',
    keywords: ['png to jpg', 'convert png to jpeg', 'transparent png to white background jpg', 'png converter'],
    relatedSlugs: ['jpg-to-png', 'compress-image', 'resize-image', 'jpg-to-pdf'],
    howToUse: [
      'Upload a PNG image (including transparent PNGs) or load the transparent sample badge.',
      'Pick a Background Fill Color (default pure white `#FFFFFF`) to replace transparent alpha areas.',
      'Adjust the JPG Quality slider and click "Download .JPG".',
    ],
    examples: [
      {
        title: 'Converting a Transparent Logo PNG to a White-Background JPG',
        input: 'Transparent-Badge.png (800×500) | Background Fill: #FFFFFF | Quality: 90%',
        output: 'Transparent-Badge.jpg (Clean white backdrop, smaller file size)',
      },
    ],
    faqs: [
      {
        question: 'What happens to transparent areas when converting PNG to JPG?',
        answer:
          'Because the JPEG specification does not support alpha transparency, raw converters often turn transparent pixels pitch black. UtilBox composites your PNG onto a clean customizable background color (default white) before encoding.',
      },
      {
        question: 'Can I choose a dark or brand-colored background instead of white?',
        answer:
          'Yes. Use the color picker to select any hex color before downloading your JPG.',
      },
      {
        question: 'How much smaller is a JPG compared to a PNG?',
        answer:
          'For complex graphics and photos, converting PNG to a 90% quality JPG typically reduces file size by 50% to 75%.',
      },
    ],
    component: PngToJpgTool,
  },
  {
    slug: 'jpg-to-png',
    name: 'JPG to PNG Converter',
    h1: 'JPG to PNG Lossless Image Converter',
    shortTitle: 'JPG to PNG Converter',
    targetKeyword: 'JPG to PNG Converter',
    seoTitle: 'JPG to PNG Converter – Convert JPEG to Lossless PNG Locally | UtilBox',
    category: 'pdf-image-tools',
    icon: FileImage,
    description:
      'Convert JPG and JPEG photos into lossless 32-bit PNG format locally inside your browser with zero quality loss or server uploads.',
    keywords: ['jpg to png', 'convert jpeg to png', 'lossless png converter', 'photo to png online'],
    relatedSlugs: ['png-to-jpg', 'compress-image', 'resize-image', 'jpg-to-pdf'],
    howToUse: [
      'Click "Upload JPG File" to select any `.jpg` or `.jpeg` image from your computer or phone.',
      'Preview the lossless PNG conversion and file metrics immediately.',
      'Click "Download .PNG" to save the converted PNG file.',
    ],
    examples: [
      {
        title: 'Converting a Product Photo from JPEG to Lossless PNG',
        input: 'Studio-Photo.jpg (800 × 500 px)',
        output: 'Studio-Photo.png (800 × 500 px lossless 32-bit PNG)',
      },
    ],
    faqs: [
      {
        question: 'Why convert a JPG image to PNG?',
        answer:
          'PNG uses lossless compression, making it ideal when you plan to edit an image repeatedly, overlay sharp UI text, or upload to design tools that require `.png` assets.',
      },
      {
        question: 'Why is the output PNG file larger than the input JPG?',
        answer:
          'JPG uses lossy compression whereas PNG preserves every single pixel losslessly without compression artifacts.',
      },
      {
        question: 'Does this converter work offline once loaded?',
        answer:
          'Yes. The conversion runs 100% locally in your browser using HTML5 Canvas.',
      },
    ],
    component: JpgToPngTool,
  },

  // --- DEVELOPER & SECURITY TOOLS (39-42) ---
  {
    slug: 'qr-code-generator',
    name: 'QR Code Generator',
    h1: 'Free Custom QR Code Generator (PNG & SVG)',
    shortTitle: 'QR Code Generator',
    targetKeyword: 'QR Code Generator',
    seoTitle: 'QR Code Generator – Create & Download Custom PNG/SVG QR Codes | UtilBox',
    category: 'developer-tools',
    popular: true,
    featuredOnHome: true,
    icon: QrCode,
    description:
      'Generate scannable high-resolution PNG and vector SVG QR codes for URLs, Wi-Fi, vCards, or text with custom colors and error correction.',
    keywords: ['qr code generator', 'free qr code maker', 'download svg qr code', 'custom qr code no expiration'],
    relatedSlugs: ['utm-link-builder', 'url-slug-generator', 'password-generator', 'base64-converter'],
    howToUse: [
      'Enter any website URL, text message, Wi-Fi string, or payment link into the input field.',
      'Choose your pixel resolution (200px to 600px), Error Correction Level (L, M, Q, H), and foreground/background colors.',
      'Download the crisp PNG image or scalable vector SVG file immediately.',
    ],
    examples: [
      {
        title: 'Creating a Print-Ready Vector QR Code for a Landing Page',
        input: 'URL: https://utilbox.fsite.workers.dev/ | Size: 320px | Error Correction: M (15%)',
        output: 'Instant downloadable PNG + infinite-scale vector SVG QR code',
      },
    ],
    faqs: [
      {
        question: 'Do QR codes generated on UtilBox ever expire?',
        answer:
          'Never. UtilBox generates static, direct-encoded QR codes. Unlike paid QR services that route through expiring redirect links, your data is encoded directly into the QR matrix forever.',
      },
      {
        question: 'Which Error Correction Level should I choose?',
        answer:
          'Level M (15%) is ideal for most web URLs. Choose Level Q (25%) or Level H (30%) for printed posters or packaging that might get scratched or smudged.',
      },
      {
        question: 'Can I download a vector SVG QR code for print design?',
        answer:
          'Yes. Click "Download SVG" to save a true vector path file that scales to billboard size in Illustrator, Figma, or Canva without pixelation.',
      },
    ],
    component: QrCodeGeneratorTool,
  },
  {
    slug: 'password-generator',
    name: 'Strong Password Generator',
    h1: 'Strong Cryptographic Password Generator',
    shortTitle: 'Password Generator',
    targetKeyword: 'Strong Password Generator',
    seoTitle: 'Strong Password Generator – Secure Web Crypto Password Maker | UtilBox',
    category: 'developer-tools',
    popular: true,
    icon: KeyRound,
    description:
      'Generate high-entropy cryptographic passwords locally in your browser using window.crypto with length, symbol, and ambiguous-character controls.',
    keywords: ['password generator', 'strong password maker', 'random password generator', 'cryptographic password tool'],
    relatedSlugs: ['base64-converter', 'json-formatter', 'qr-code-generator', 'remove-special-characters'],
    howToUse: [
      'Drag the Password Length slider between 6 and 64 characters (16+ recommended).',
      'Toggle Uppercase (A-Z), Lowercase (a-z), Numbers (0-9), Symbols, or "Exclude Ambiguous Characters".',
      'Review the Entropy score in bits and click "Copy Password" or "Regenerate".',
    ],
    examples: [
      {
        title: 'Generating a 20-Character Production Database Password',
        input: 'Length: 20 | Upper + Lower + Numbers + Symbols',
        output: 'Entropy: ~131 bits (Very Strong / Cryptographic Grade) + 4 backup passwords',
      },
    ],
    faqs: [
      {
        question: 'How are these passwords generated securely?',
        answer:
          'UtilBox uses your browser’s hardware-backed `window.crypto.getRandomValues()` CSPRNG (Cryptographically Secure Pseudo-Random Number Generator) rather than predictable `Math.random()` calls.',
      },
      {
        question: 'Are generated passwords ever logged or sent over the internet?',
        answer:
          'Never. Password generation occurs strictly inside your local browser memory with zero network activity.',
      },
      {
        question: 'What does "Exclude Ambiguous Characters" do?',
        answer:
          'It removes characters that look identical in many fonts—such as `I`, `l`, `1`, `O`, and `0`—making passwords much easier to type manually when needed.',
      },
    ],
    component: PasswordGeneratorTool,
  },
  {
    slug: 'json-formatter',
    name: 'JSON Formatter & Validator',
    h1: 'JSON Formatter, Validator & Minifier',
    shortTitle: 'JSON Formatter',
    targetKeyword: 'JSON Formatter',
    seoTitle: 'JSON Formatter & Validator – Pretty Print, Validate & Minify JSON | UtilBox',
    category: 'developer-tools',
    popular: true,
    featuredOnHome: true,
    icon: Braces,
    description:
      'Format, validate, pretty-print (2-space, 4-space, tab), sort object keys alphabetically, or minify JSON payloads locally with exact syntax error diagnostics.',
    keywords: ['json formatter', 'json validator', 'json pretty print', 'json minifier', 'sort json keys'],
    relatedSlugs: ['base64-converter', 'text-diff-checker', 'find-and-replace-text', 'password-generator'],
    howToUse: [
      'Paste raw or minified JSON into the left editor.',
      'Select 2 Spaces, 4 Spaces, Tab indentation, or Minify (1 Line).',
      'Optionally enable "Sort object keys alphabetically (A → Z)" to normalize payloads before diffing.',
      'If your JSON contains a syntax error, inspect the amber diagnostic banner showing the exact error message.',
    ],
    examples: [
      {
        title: 'Pretty-Printing & Sorting Keys in an API Response',
        input: '{"z":1,"a":{"d":4,"b":2}} (Indent: 2 Spaces, Sort Keys: Enabled)',
        output: 'Valid JSON · 8 lines formatted with keys sorted A → Z',
      },
    ],
    faqs: [
      {
        question: 'Is it safe to paste production JSON configs or API payloads here?',
        answer:
          'Yes. Unlike online debuggers that log pasted JSON to backend databases, UtilBox parses and formats your JSON 100% locally in your browser’s V8/JavaScript engine.',
      },
      {
        question: 'Why is sorting JSON keys alphabetically useful?',
        answer:
          'Sorting keys recursively puts every nested object in deterministic A–Z order, making it effortless to compare two API responses in our Text Diff Checker.',
      },
      {
        question: 'Can I minify formatted JSON back into a single compact line?',
        answer:
          'Yes. Click the "Minify (1 Line)" button to strip all unnecessary whitespace and line breaks.',
      },
    ],
    component: JsonFormatterTool,
  },
  {
    slug: 'base64-converter',
    name: 'Base64 Encoder & Decoder',
    h1: 'UTF-8 Base64 Encoder & Decoder Online',
    shortTitle: 'Base64 Converter',
    targetKeyword: 'Base64 Encoder Decoder',
    seoTitle: 'Base64 Encoder & Decoder – UTF-8 & URL-Safe Base64 Converter | UtilBox',
    category: 'developer-tools',
    icon: Binary,
    description:
      'Encode plain text to Base64 or decode Base64 strings back to UTF-8 text locally in your browser with full Unicode/emoji and URL-safe RFC 4648 support.',
    keywords: ['base64 encoder', 'base64 decoder', 'base64 converter online', 'utf8 base64 encode', 'url safe base64'],
    relatedSlugs: ['json-formatter', 'password-generator', 'qr-code-generator', 'url-slug-generator'],
    howToUse: [
      'Choose "Encode to Base64" or "Decode from Base64".',
      'Paste your UTF-8 text or Base64 string into the input box.',
      'Optionally check "URL-Safe Base64 (RFC 4648)" when encoding JWT segments or URL query parameters.',
      'Copy the converted output or click "Swap Input ⇄ Output" to reverse the transformation.',
    ],
    examples: [
      {
        title: 'Encoding a UTF-8 API Header String to Base64',
        input: 'UtilBox — 100% Local Browser Utilities!',
        output: 'VXRpbEJveCDigJQgMTAwJSBMb2NhbCBCcm93c2VyIFV0aWxpdGllcyE=',
      },
    ],
    faqs: [
      {
        question: 'Does this Base64 converter handle Unicode characters, accents, and emojis without crashing?',
        answer:
          'Yes. Standard JavaScript `btoa()` throws an error on multi-byte Unicode characters. UtilBox encodes text via `TextEncoder` into raw UTF-8 byte arrays first so emojis, CJK characters, and accented letters encode and decode losslessly.',
      },
      {
        question: 'What is URL-Safe Base64 (RFC 4648)?',
        answer:
          'Standard Base64 uses `+`, `/`, and `=` characters which have special meanings in URLs. URL-Safe Base64 replaces `+` with `-`, `/` with `_`, and strips trailing `=` padding.',
      },
      {
        question: 'Are my encoded tokens or credentials kept private?',
        answer:
          'Yes. All Base64 encoding and decoding happens locally in your browser with zero network requests.',
      },
    ],
    component: Base64ConverterTool,
  },

  // --- NEW FINANCIAL & INTEREST CALCULATORS (43-46) ---
  {
    slug: 'emi-calculator',
    name: 'Loan EMI Calculator',
    h1: 'Loan EMI Calculator (Home, Car & Personal Loan)',
    shortTitle: 'Loan EMI Calculator',
    targetKeyword: 'Loan EMI Calculator',
    seoTitle: 'Loan EMI Calculator – Calculate Monthly Home, Car & Personal Loan EMI | UtilBox',
    category: 'calculators',
    popular: true,
    featuredOnHome: true,
    icon: Calculator,
    description:
      'Calculate exact monthly Loan EMI, total interest payable, and principal vs interest breakdown for Home, Car, Education, and Personal loans.',
    keywords: ['emi calculator', 'home loan emi calculator', 'car loan emi calculator', 'personal loan monthly emi', 'loan interest calculator'],
    relatedSlugs: ['loan-prepayment-calculator', 'sip-calculator', 'compound-interest-calculator', 'simple-interest-calculator'],
    howToUse: [
      'Enter your Loan Principal Amount or select a quick preset (1L, 5L, 15L, 30L, 50L).',
      'Enter the Annual Interest Rate (% p.a.) offered by your bank or lender.',
      'Set the Loan Tenure in Years or toggle to Months.',
      'Review your Monthly EMI, Total Interest Payable, Total Payment, and visual Principal-to-Interest ratio bar.',
    ],
    examples: [
      {
        title: 'Calculating Monthly EMI for a 15,00,000 Home Loan at 8.75% for 15 Years',
        input: 'Loan Amount: 15,00,000 | Rate: 8.75% p.a. | Tenure: 15 Years (180 months)',
        output: 'Monthly EMI: 14,992 | Total Interest: +11,98,521 | Total Payable: 26,98,521',
      },
    ],
    faqs: [
      {
        question: 'What is the mathematical formula used to calculate Loan EMI?',
        answer:
          'We use the standard reducing-balance amortization formula: EMI = [P × r × (1 + r)^n] ÷ [(1 + r)^n - 1], where P is Principal, r is monthly interest rate (Annual Rate ÷ 12 ÷ 100), and n is total monthly installments.',
      },
      {
        question: 'Can I switch the loan tenure between years and months?',
        answer:
          'Yes. Click the "Yr" or "Mo" toggle right above the Loan Tenure input to enter durations in either years or exact months.',
      },
      {
        question: 'How can I reduce the total interest payable on my EMI loan?',
        answer:
          'Making periodic lump-sum or extra monthly prepayments early in your loan tenure directly reduces principal. Use our linked Loan Prepayment & Interest Saver Simulator to test prepayment scenarios.',
      },
    ],
    component: EmiCalculatorTool,
  },
  {
    slug: 'sip-calculator',
    name: 'SIP Return Calculator',
    h1: 'SIP Calculator – Mutual Fund SIP Return Calculator',
    shortTitle: 'SIP Return Calculator',
    targetKeyword: 'SIP Calculator',
    seoTitle: 'SIP Calculator – Calculate Mutual Fund SIP Maturity & Returns Online | UtilBox',
    category: 'calculators',
    popular: true,
    featuredOnHome: true,
    icon: PiggyBank,
    description:
      'Project mutual fund Systematic Investment Plan (SIP) maturity value, total invested capital, and compounded wealth gains over 1 to 50 years.',
    keywords: ['sip calculator', 'mutual fund sip return calculator', 'monthly sip maturity calculator', 'wealth compounding calculator'],
    relatedSlugs: ['compound-interest-calculator', 'simple-interest-calculator', 'emi-calculator', 'percentage-calculator'],
    howToUse: [
      'Enter your Monthly SIP Investment Amount or pick a preset (2,500/mo to 50,000/mo).',
      'Set your Expected Annual Return Rate (% p.a., e.g., 12% for equity mutual funds).',
      'Enter your Investment Duration in Years.',
      'View your Estimated Total Maturity Value, Total Invested Amount, Estimated Wealth Gained, and wealth multiple.',
    ],
    examples: [
      {
        title: '10,000 Monthly SIP for 10 Years at 12% Expected Annual Return',
        input: 'Monthly SIP: 10,000 | Expected Return: 12% p.a. | Duration: 10 Years (120 months)',
        output: 'Invested: 12,00,000 | Est. Wealth Gained: +11,23,391 | Total Maturity Value: 23,23,391 (1.94x)',
      },
    ],
    faqs: [
      {
        question: 'How is SIP maturity value calculated?',
        answer:
          'SIP returns are calculated using the future value of an annuity-due formula: M = P × [((1 + i)^n - 1) ÷ i] × (1 + i), where P is monthly SIP amount, i is monthly periodic rate (annual rate ÷ 12 ÷ 100), and n is number of months.',
      },
      {
        question: 'Why does long-term SIP duration dramatically increase the wealth multiple?',
        answer:
          'Because of monthly compounding, returns earned in early years start generating their own returns in later years, causing the Compounded Gains share to exceed the invested principal over 10+ year horizons.',
      },
      {
        question: 'Are mutual fund SIP returns guaranteed?',
        answer:
          'Equity and debt mutual fund returns depend on market performance. This calculator provides an instant mathematical projection based on your chosen expected annual rate.',
      },
    ],
    component: SipCalculatorTool,
  },
  {
    slug: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    h1: 'Compound Interest Calculator (Daily, Monthly, Quarterly, Yearly)',
    shortTitle: 'Compound Interest',
    targetKeyword: 'Compound Interest Calculator',
    seoTitle: 'Compound Interest Calculator – FD & Investment Compounding Formula | UtilBox',
    category: 'calculators',
    popular: true,
    icon: TrendingUp,
    description:
      'Calculate compound interest, final maturity amount, bonus over simple interest, and Effective Annual Yield (APY) across 5 compounding frequencies.',
    keywords: ['compound interest calculator', 'fd interest calculator', 'quarterly compounding calculator', 'effective annual yield calculator'],
    relatedSlugs: ['simple-interest-calculator', 'sip-calculator', 'emi-calculator', 'percentage-calculator'],
    howToUse: [
      'Enter your initial Principal Amount (P) and Annual Interest Rate (% p.a.).',
      'Specify the Time Period in Years.',
      'Select the Compounding Frequency: Yearly, Half-Yearly, Quarterly (standard for bank FDs), Monthly, or Daily.',
      'Compare Final Maturity Value, Total Compound Interest, Bonus Over Simple Interest, and Effective Annual Yield (APY).',
    ],
    examples: [
      {
        title: '1,00,000 Fixed Deposit at 9.5% Compounded Quarterly for 5 Years',
        input: 'Principal: 1,00,000 | Rate: 9.5% p.a. | Time: 5 Years | Frequency: Quarterly (4x/yr)',
        output: 'Final Maturity Value: 1,59,911.02 | Compound Interest: +59,911.02 (APY: 9.84%)',
      },
    ],
    faqs: [
      {
        question: 'What is the formula for Compound Interest?',
        answer:
          'Maturity Amount A = P × (1 + r / n)^(n × t), where P is principal, r is decimal annual interest rate, n is compounding frequency per year, and t is time in years. Compound Interest = A - P.',
      },
      {
        question: 'What does "Bonus Over Simple Interest" show?',
        answer:
          'It shows the exact extra money you earn strictly from interest-on-interest compounding compared to a flat Simple Interest loan or deposit at the same nominal rate.',
      },
      {
        question: 'Which compounding frequency do bank Fixed Deposits (FDs) use?',
        answer:
          'Most retail bank Fixed Deposits compound interest Quarterly (4 times per year).',
      },
    ],
    component: CompoundInterestCalculatorTool,
  },
  {
    slug: 'simple-interest-calculator',
    name: 'Simple Interest Calculator',
    h1: 'Simple Interest Calculator (Years, Months & Days)',
    shortTitle: 'Simple Interest',
    targetKeyword: 'Simple Interest Calculator',
    seoTitle: 'Simple Interest Calculator – P × R × T / 100 Interest Formula | UtilBox',
    category: 'calculators',
    icon: Coins,
    description:
      'Calculate Simple Interest (SI = P × R × T ÷ 100), average monthly interest, and total maturity amount for durations in years, months, or days.',
    keywords: ['simple interest calculator', 'si formula calculator', 'prt 100 interest calculator', 'short term loan interest calculator'],
    relatedSlugs: ['compound-interest-calculator', 'emi-calculator', 'sip-calculator', 'percentage-calculator'],
    howToUse: [
      'Enter the Principal Amount (P) and Annual Interest Rate (R % p.a.).',
      'Enter the Time Period (T) and choose whether the duration is in Years, Months (T/12), or Days (T/365).',
      'View Total Simple Interest, Average Monthly Interest, and Total Final Amount (P + SI) immediately.',
    ],
    examples: [
      {
        title: 'Calculating 3 Years of Simple Interest on 50,000 at 8.5% p.a.',
        input: 'Principal: 50,000 | Rate: 8.5% | Time: 3 Years',
        output: 'Simple Interest: +12,750 | Average Monthly Interest: 354.17/mo | Total Amount: 62,750',
      },
    ],
    faqs: [
      {
        question: 'How do I calculate simple interest when the duration is given in months or days?',
        answer:
          'Switch the Time Unit dropdown to "Months (T / 12)" or "Days (T / 365)". The calculator automatically converts months or days into fractional years before applying SI = (P × R × T) ÷ 100.',
      },
      {
        question: 'What is the difference between Simple Interest and Compound Interest?',
        answer:
          'Simple Interest is calculated strictly on the original principal amount throughout the entire tenure, whereas Compound Interest adds accumulated interest back into the principal at each compounding interval.',
      },
      {
        question: 'Can I copy the complete calculation breakdown?',
        answer:
          'Yes. Click "Copy Simple Interest" in the top toolbar to copy Principal, Simple Interest, and Total Maturity Amount.',
      },
    ],
    component: SimpleInterestCalculatorTool,
  },

  // --- NEW TEXT FORMATTING & EXTRACTION TOOLS (47-50) ---
  {
    slug: 'reverse-text',
    name: 'Reverse Text Generator',
    h1: 'Reverse Text, Words & Lines Generator',
    shortTitle: 'Reverse Text Generator',
    targetKeyword: 'Reverse Text Generator',
    seoTitle: 'Reverse Text Generator – Flip Characters, Words & Line Order Online | UtilBox',
    category: 'text-tools',
    icon: ArrowLeftRight,
    description:
      'Reverse entire text strings character-by-character, reverse word order, flip letters inside each word, or invert line order instantly.',
    keywords: ['reverse text generator', 'backwards text converter', 'flip word order', 'reverse lines online'],
    relatedSlugs: ['text-repeater', 'text-case-converter', 'word-character-counter', 'alphabetical-line-sorter'],
    howToUse: [
      'Choose one of the 4 reversal modes: Reverse All Characters, Reverse Word Order, Reverse Each Word’s Letters, or Reverse Line Order.',
      'Paste or type your text into the left editor.',
      'Copy the flipped output from the right panel with one click.',
    ],
    examples: [
      {
        title: 'Reversing Characters vs Reversing Word Sequence',
        input: 'UtilBox runs 100% locally',
        output: 'Characters: yllacol %001 snur xoBlitU | Words: locally 100% runs UtilBox',
      },
    ],
    faqs: [
      {
        question: 'Does the character reverser handle emojis and Unicode symbols properly?',
        answer:
          'Yes. We split strings using Unicode code-point iteration (`Array.from(text)`) rather than naive UTF-16 `.split("")`, preventing surrogate pairs and emojis from corrupting when reversed.',
      },
      {
        question: 'What is the difference between "Reverse Word Order" and "Reverse Each Word’s Letters"?',
        answer:
          '"Reverse Word Order" keeps every word spelled normally but flips the sentence from last word to first word. "Reverse Each Word’s Letters" keeps words in their original positions while spelling each individual word backwards.',
      },
      {
        question: 'How does "Reverse Line Order" work?',
        answer:
          'It flips a multi-line list upside down so the bottom line becomes line 1—ideal for reversing chronological log files.',
      },
    ],
    component: ReverseTextTool,
  },
  {
    slug: 'text-repeater',
    name: 'Text Repeater Online',
    h1: 'Text Repeater Online (With Custom Delimiters & Numbering)',
    shortTitle: 'Text Repeater',
    targetKeyword: 'Text Repeater Online',
    seoTitle: 'Text Repeater Online – Repeat Text or Lines up to 1,000 Times | UtilBox',
    category: 'text-tools',
    icon: Repeat,
    description:
      'Repeat any text string, emoji, or template phrase up to 1,000 times with custom separators (new line, space, comma) and optional line numbering.',
    keywords: ['text repeater', 'repeat text online', 'word repeater generator', 'numbered list repeater'],
    relatedSlugs: ['add-prefix-suffix-lines', 'reverse-text', 'social-line-break-formatter', 'word-character-counter'],
    howToUse: [
      'Enter the text, phrase, or template line you want to repeat.',
      'Set the Repeat Count (1 to 1,000) and pick a Separator (New Line, Space, Comma, None, or Custom).',
      'Optionally enable "Add sequential numbering (1. 2. 3.)" and copy the generated block.',
    ],
    examples: [
      {
        title: 'Generating 5 Numbered QA Test Placeholder Rows',
        input: 'Text: "Sample test record" | Count: 5 | Separator: New Line | Numbering: Enabled',
        output: '1. Sample test record\n2. Sample test record\n3. Sample test record\n4. Sample test record\n5. Sample test record',
      },
    ],
    faqs: [
      {
        question: 'What is the maximum number of repetitions supported?',
        answer:
          'You can repeat any text block up to 1,000 times instantaneously in your browser without lag.',
      },
      {
        question: 'Can I insert a custom delimiter like a pipe or semicolon between repetitions?',
        answer:
          'Yes. Select "Custom Delimiter" in the Separator dropdown and enter any symbol or character sequence.',
      },
      {
        question: 'How do I create a numbered list of repeated items?',
        answer:
          'Check the "Add sequential numbering (1. 2. 3.)" option to prefix each repetition with its index number.',
      },
    ],
    component: TextRepeaterTool,
  },
  {
    slug: 'extract-emails',
    name: 'Extract Emails from Text',
    h1: 'Extract Email Addresses from Text, Logs & CSVs',
    shortTitle: 'Extract Emails',
    targetKeyword: 'Extract Emails from Text',
    seoTitle: 'Extract Emails from Text – Free Email Extractor & Deduplicator | UtilBox',
    category: 'text-tools',
    popular: true,
    icon: MailSearch,
    description:
      'Extract all valid email addresses from messy text blocks, email headers, HTML source, or CSV logs with instant deduplication and sorting.',
    keywords: ['extract emails from text', 'email extractor online', 'find email addresses in text', 'deduplicate email list'],
    relatedSlugs: ['extract-urls', 'remove-duplicate-lines', 'find-and-replace-text', 'alphabetical-line-sorter'],
    howToUse: [
      'Paste any raw document, HTML snippet, email thread, or CSV dump into the left editor.',
      'Keep "Deduplicate", "Lowercase all", and "Sort A → Z" checked to clean the extracted mailing list automatically.',
      'Choose New Line, Comma, or Semicolon output formatting to paste directly into Gmail, Outlook, or Excel.',
    ],
    examples: [
      {
        title: 'Pulling Unique Contacts from a Raw Support Thread',
        input: 'Contact Sales <SALES@utilbox.dev> or Priya (priya.sharma@example.co.in). Duplicate: sales@utilbox.dev',
        output: 'priya.sharma@example.co.in\nsales@utilbox.dev (2 unique emails extracted, 1 duplicate removed)',
      },
    ],
    faqs: [
      {
        question: 'Does the email extractor remove duplicate email addresses automatically?',
        answer:
          'Yes. When "Deduplicate" and "Lowercase all" are checked (default), `SALES@domain.com` and `sales@domain.com` are normalized and merged into a single unique address.',
      },
      {
        question: 'Which separator should I choose for pasting into Outlook or Gmail BCC?',
        answer:
          'Choose "Comma (, )" for Gmail and Apple Mail, or "Semicolon (; )" for Microsoft Outlook, or "New Line" for Google Sheets and Excel columns.',
      },
      {
        question: 'Is my customer contact list kept private?',
        answer:
          '100% private. Pattern matching runs locally inside your browser tab with zero server transmission.',
      },
    ],
    component: ExtractEmailsTool,
  },
  {
    slug: 'extract-urls',
    name: 'Extract URLs from Text',
    h1: 'Extract URLs & Links from Text or HTML',
    shortTitle: 'Extract URLs',
    targetKeyword: 'Extract URLs from Text',
    seoTitle: 'Extract URLs from Text – Link Extractor & URL Deduplicator | UtilBox',
    category: 'text-tools',
    icon: Globe,
    description:
      'Extract all HTTP and HTTPS links from raw text, Markdown, or HTML source code with automatic trailing-punctuation cleanup and deduplication.',
    keywords: ['extract urls from text', 'link extractor online', 'find links in html text', 'url list cleaner'],
    relatedSlugs: ['extract-emails', 'remove-duplicate-lines', 'utm-link-builder', 'url-slug-generator'],
    howToUse: [
      'Paste your raw article, Markdown notes, chat log, or HTML source code into the left input box.',
      'Enable "Deduplicate", "Clean trailing slashes", and "Sort A → Z" to normalize the extracted URLs.',
      'Copy the clean list of unique links with a single click.',
    ],
    examples: [
      {
        title: 'Extracting Clean Links from Markdown & Parentheses',
        input: 'Docs at https://utilbox.fsite.workers.dev/text-tools/ and (https://utilbox.fsite.workers.dev/calculators).',
        output: 'https://utilbox.fsite.workers.dev/calculators\nhttps://utilbox.fsite.workers.dev/text-tools',
      },
    ],
    faqs: [
      {
        question: 'Does the URL extractor strip accidental periods or closing parentheses at the end of a sentence?',
        answer:
          'Yes. When a link appears inside parentheses or at the end of a sentence—like `(https://example.com/page).`—our parser automatically strips trailing punctuation so every extracted URL resolves cleanly.',
      },
      {
        question: 'How does "Clean trailing slashes" help with URL deduplication?',
        answer:
          'It normalizes `https://example.com/guide/` and `https://example.com/guide` to the exact same canonical string so duplicate links are caught and removed.',
      },
      {
        question: 'Can I extract links from raw HTML source code?',
        answer:
          'Yes. Paste raw HTML markup and the tool will extract every `http://` and `https://` URL present in `href` attributes or body text.',
      },
    ],
    component: ExtractUrlsTool,
  },
  ...extendedToolsRegistry,
];

export const toolsRegistry: ToolDefinition[] = (() => {
  const seen = new Set<string>();
  const unique: ToolDefinition[] = [];
  for (const tool of rawToolsRegistry) {
    const cleanSlug = tool.slug.trim().replace(/^\/+|\/+$/g, '');
    if (!cleanSlug || cleanSlug.includes('tool') || cleanSlug.includes('/') || seen.has(cleanSlug)) {
      continue;
    }
    seen.add(cleanSlug);
    unique.push({ ...tool, slug: cleanSlug });
  }
  return unique;
})();

// ==================== REGISTRY LOOKUP HELPERS ====================

export function normalizePathname(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0].split('#')[0];
  if (!withoutQuery || withoutQuery === '/') return '/';
  return withoutQuery.replace(/\/+$/, '');
}

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  const clean = slug.replace(/^\/+|\/+$/g, '');
  return toolsRegistry.find((t) => t.slug === clean);
}

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  const clean = slug.replace(/^\/+|\/+$/g, '') as CategorySlug;
  return CATEGORIES.find((c) => c.slug === clean);
}

export function getToolsByCategory(categorySlug: CategorySlug): ToolDefinition[] {
  return toolsRegistry.filter((t) => t.category === categorySlug);
}

export function getFeaturedHomeTools(): ToolDefinition[] {
  const bySlug = FEATURED_HOME_SLUGS
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));
  if (bySlug.length > 0) return bySlug;
  return toolsRegistry.filter((t) => t.featuredOnHome).slice(0, 14);
}

export function getRelatedTools(tool: ToolDefinition): ToolDefinition[] {
  const related = tool.relatedSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolDefinition => Boolean(t));
  if (related.length >= 3) return related.slice(0, 4);

  const sameCategory = toolsRegistry.filter(
    (t) => t.category === tool.category && t.slug !== tool.slug && !related.includes(t)
  );
  return [...related, ...sameCategory].slice(0, 4);
}

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website';
  jsonLd: Record<string, unknown>[];
  is404: boolean;
}

export function getRouteMetadata(rawPathname: string): RouteSeoMetadata {
  const pathname = normalizePathname(rawPathname);
  const canonicalUrl = pathname === '/' ? `${CANONICAL_BASE}/` : `${CANONICAL_BASE}${pathname}`;

  if (pathname === '/') {
    const totalCount = toolsRegistry.length;
    return {
      title: `UtilBox – ${totalCount}+ Free Online Calculators, PDF, Image, SVG, Text & Developer Tools`,
      description:
        `Use ${totalCount} fast, free client-side online tools for PDF merge & split, PNG/JPG/SVG conversion, Loan EMI, SIP & GST calculation, audio/video utilities, text formatting, and developer tools.`,
      canonicalUrl,
      ogType: 'website',
      is404: false,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'UtilBox',
          url: `${CANONICAL_BASE}/`,
          description:
            `${totalCount} free online client-side browser micro-tools across financial calculators, PDF & image converters, SVG vector utilities, text formatting, creator utilities, and developer tools.`,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'UtilBox',
          url: `${CANONICAL_BASE}/`,
          logo: `${CANONICAL_BASE}/icon-512.png`,
        },
      ],
    };
  }

  const category = getCategoryBySlug(pathname);
  if (category) {
    const categoryTools = getToolsByCategory(category.slug);
    return {
      title: `${category.name} (${categoryTools.length} Free Browser Tools) | UtilBox`,
      description: category.description,
      canonicalUrl,
      ogType: 'website',
      is404: false,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: category.name,
          url: canonicalUrl,
          description: category.description,
          hasPart: categoryTools.map((t) => ({
            '@type': 'WebApplication',
            name: t.h1,
            url: `${CANONICAL_BASE}/${t.slug}`,
          })),
        },
      ],
    };
  }

  const tool = getToolBySlug(pathname);
  if (tool) {
    return {
      title: tool.metaTitle || tool.seoTitle,
      description:
        tool.metaDescription ||
        `${tool.description} Runs 100% locally in your browser with instant results and zero data uploads.`,
      canonicalUrl,
      ogType: 'website',
      is404: false,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: tool.h1,
          alternateName: tool.targetKeyword,
          url: canonicalUrl,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
          description: tool.description,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: tool.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    };
  }

  const legalPages: Record<string, { title: string; description: string }> = {
    '/about': {
      title: `About UtilBox – ${toolsRegistry.length} Privacy-First Client-Side Browser Tools`,
      description:
        `Learn how UtilBox runs ${toolsRegistry.length} calculators, PDF & image tools, SVG utilities, text utilities, creator tools, and developer utilities 100% locally in your web browser with zero server uploads.`,
    },
    '/privacy-policy': {
      title: 'Privacy Policy – Local Browser Processing & Cookie Disclosure | UtilBox',
      description:
        'Read the UtilBox Privacy Policy covering 100% client-side in-browser data processing, analytics and cookie practices, and advertising transparency.',
    },
    '/terms-of-use': {
      title: 'Terms of Use & Utility Disclaimer | UtilBox',
      description:
        'Review the Terms of Use, acceptable usage policy, and informational disclaimer for UtilBox client-side calculators, PDF/image tools, and formatting utilities.',
    },
    '/contact': {
      title: 'Contact UtilBox – Tool Requests, Feedback & Support',
      description:
        'Get in touch with the UtilBox team to suggest a new client-side micro-tool, report a bug, or ask a question.',
    },
  };

  if (legalPages[pathname]) {
    return {
      title: legalPages[pathname].title,
      description: legalPages[pathname].description,
      canonicalUrl,
      ogType: 'website',
      is404: false,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: legalPages[pathname].title,
          url: canonicalUrl,
          description: legalPages[pathname].description,
        },
      ],
    };
  }

  return {
    title: 'Page Not Found (404) | UtilBox',
    description: `The requested page could not be found. Browse all ${toolsRegistry.length} free online browser tools on UtilBox.`,
    canonicalUrl: `${CANONICAL_BASE}/`,
    ogType: 'website',
    is404: true,
    jsonLd: [],
  };
}

export function getAllValidRoutes(): string[] {
  const staticRoutes = [
    '/',
    ...CATEGORIES.map((c) => `/${c.slug}`),
    '/about',
    '/privacy-policy',
    '/terms-of-use',
    '/contact',
  ];
  const toolRoutes = toolsRegistry
    .map((t) => t.slug.trim().replace(/^\/+|\/+$/g, ''))
    .filter((slug) => slug.length > 0 && !slug.includes('tool') && !slug.includes('/'))
    .map((slug) => `/${slug}`);
  return Array.from(new Set([...staticRoutes, ...toolRoutes]));
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateSitemapXml(routeLastmod?: Record<string, string>): string {
  const routes = getAllValidRoutes();
  const categoryRoutes = new Set(CATEGORIES.map((c) => `/${c.slug}`));
  const legalRoutes = new Set(['/about', '/privacy-policy', '/terms-of-use', '/contact']);
  const seenLocs = new Set<string>();
  const urlEntries: string[] = [];

  for (const route of routes) {
    const cleanRoute = route === '/' ? '/' : `/${route.replace(/^\/+|\/+$/g, '')}`;
    const rawLoc = cleanRoute === '/' ? `${CANONICAL_BASE}/` : `${CANONICAL_BASE}${cleanRoute}`;
    if (seenLocs.has(rawLoc)) continue;
    seenLocs.add(rawLoc);

    const loc = escapeXml(rawLoc);
    const verifiedLastmod = routeLastmod?.[cleanRoute];
    const hasValidDate = Boolean(verifiedLastmod && /^\d{4}-\d{2}-\d{2}$/.test(verifiedLastmod));
    const priority =
      cleanRoute === '/'
        ? '1.0'
        : categoryRoutes.has(cleanRoute)
        ? '0.9'
        : legalRoutes.has(cleanRoute)
        ? '0.5'
        : '0.8';

    const lines = [`  <url>`, `    <loc>${loc}</loc>`];
    if (hasValidDate) {
      lines.push(`    <lastmod>${verifiedLastmod}</lastmod>`);
    }
    lines.push(`    <changefreq>weekly</changefreq>`, `    <priority>${priority}</priority>`, `  </url>`);
    urlEntries.push(lines.join('\n'));
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries.join('\n')}\n</urlset>\n`;
}

export function generateRobotsTxt(): string {
  return `User-agent: *\nAllow: /\nSitemap: ${CANONICAL_BASE}/sitemap.xml\n`;
}


