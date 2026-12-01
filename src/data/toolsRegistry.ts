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
} from '../components/tools/CalculatorTools';

export const CANONICAL_BASE = 'https://utilbox.fsite.workers.dev';
export const GOOGLE_SITE_VERIFICATION = 'O-cwM9ZbFyQTKNhBrz5rAwGtTt0IfJTbesgGLxEwL6U';

export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: 'text-tools',
    name: 'Text, Formatting & Content Cleaning Tools',
    shortName: 'Text Tools',
    headline: 'Text, Formatting & Content Cleaning Tools',
    description:
      'Clean messy copy, count words and reading time, deduplicate lists, compare line differences, and generate clean SEO URL slugs locally in your browser.',
    seoGuidanceTitle: 'Why Browser-Side Text Processing Is Faster and Safer',
    seoGuidanceParagraphs: [
      'Writers, editors, software engineers, and SEO specialists routinely handle confidential drafts, internal CSV exports, and proprietary code snippets. Unlike cloud-based text processors that transmit pasted content to remote APIs, every text utility on UtilBox executes 100% locally inside your browser tab.',
      'From stripping duplicate rows and normalizing whitespace to generating clean kebab-case URL slugs and running regular expression find-and-replace passes, transformations occur in milliseconds with zero network round-trips.',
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
    slug: 'calculators',
    name: 'Smart Everyday & Decision Calculators',
    shortName: 'Calculators',
    headline: 'Smart Everyday & Decision Calculators',
    description:
      'Calculate GST inclusive/exclusive prices, stacked retail discounts, profit margins, loan prepayment savings, CGPA conversions, working days, and freelance rates.',
    seoGuidanceTitle: 'Instant Financial, Academic & Date Decision Calculators',
    seoGuidanceParagraphs: [
      'Everyday financial and scheduling decisions should not require building a custom spreadsheet from scratch. Whether you are extracting 18% GST from an inclusive invoice, testing how an extra monthly payment shortens a 15-year home loan, or pricing freelance billable hours, accurate formulas make the difference.',
      'All UtilBox calculators update live as you type using tabular numerals for jitter-free comparisons and clear formula breakdowns.',
    ],
  },
];

export const toolsRegistry: ToolDefinition[] = [
  // ==================== CATEGORY 1: TEXT TOOLS (1-10) ====================
  {
    slug: 'word-character-counter',
    name: 'Word, Character & Reading Time Counter',
    shortTitle: 'Word & Character Counter',
    category: 'text-tools',
    popular: true,
    description:
      'Count words, characters with and without spaces, sentences, paragraphs, lines, and estimated reading time in real time.',
    keywords: ['word counter', 'character counter', 'reading time', 'line counter', 'letter count', 'essay length'],
    relatedSlugs: ['social-character-limit-checker', 'script-speaking-time-calculator', 'remove-extra-spaces', 'text-case-converter'],
    howToUse: [
      'Type or paste your article, essay, code comments, or social draft into the text editor.',
      'Review live word count, character count (with and without spaces), sentence count, and paragraph metrics above the editor.',
      'Adjust the Reading Speed (WPM) dropdown between 150 and 300 WPM to match your audience pace.',
      'Click "Copy Text & Stats" to copy a formatted summary along with your text.',
    ],
    examples: [
      {
        title: 'Blog Post SEO Meta & Article Length Check',
        input: 'UtilBox runs 100% locally inside your web browser. Fast, private, and free.',
        output: 'Words: 12 | Characters: 75 (No spaces: 64) | Sentences: 2 | Reading Time: 4s',
      },
    ],
    faqs: [
      {
        question: 'How is reading time calculated in this word counter?',
        answer:
          'Reading time is calculated by dividing the total word count by your selected words-per-minute (WPM) speed. The default 200 WPM reflects average adult silent reading speed for informational web content.',
      },
      {
        question: 'Does the character counter include spaces and line breaks?',
        answer:
          'We display both metrics simultaneously: "Characters" includes all spaces and punctuation, while "No Spaces" strips all whitespace characters so you can verify strict academic or translation character counts.',
      },
      {
        question: 'Is my pasted text sent to any external server?',
        answer:
          'No. All word, sentence, and character counting happens 100% locally in your browser memory using client-side JavaScript.',
      },
    ],
    component: WordCharacterCounterTool,
  },
  {
    slug: 'remove-duplicate-lines',
    name: 'Remove Duplicate Lines Tool',
    shortTitle: 'Remove Duplicate Lines',
    category: 'text-tools',
    popular: true,
    description:
      'Eliminate repeated lines from lists, logs, or CSV rows while preserving original order, with case sensitivity and whitespace controls.',
    keywords: ['deduplicate lines', 'remove duplicates', 'unique lines', 'list cleaner', 'duplicate remover'],
    relatedSlugs: ['alphabetical-line-sorter', 'remove-extra-spaces', 'hashtag-cleaner', 'add-prefix-suffix-lines'],
    howToUse: [
      'Paste your multi-line list (emails, URLs, keywords, or log entries) into the left input box.',
      'Toggle case-sensitive matching if "Apple" and "apple" should be treated as separate items.',
      'Keep "Trim leading & trailing whitespace" checked to catch duplicates disguised by trailing spaces.',
      'Click "Copy Unique Lines" to copy your deduplicated list.',
    ],
    examples: [
      {
        title: 'Cleaning an Email or Keyword List',
        input: 'alpha@test.com\nbeta@test.com\nALPHA@test.com\nbeta@test.com',
        output: 'alpha@test.com\nbeta@test.com (2 duplicates removed)',
      },
    ],
    faqs: [
      {
        question: 'Does removing duplicate lines change the order of my list?',
        answer:
          'No. This tool preserves the exact first-seen order of every unique line. If you want to sort the output alphabetically, use our Alphabetical Line Sorter.',
      },
      {
        question: 'Why were two visually identical lines not merged?',
        answer:
          'One of the lines likely had trailing spaces or different capitalization. Enable "Trim leading & trailing whitespace" and uncheck "Case-sensitive matching" to merge them.',
      },
      {
        question: 'How many lines can I deduplicate at once?',
        answer:
          'Because the tool uses a native JavaScript Set in your browser, it can process tens of thousands of lines in a few milliseconds.',
      },
    ],
    component: RemoveDuplicateLinesTool,
  },
  {
    slug: 'remove-extra-spaces',
    name: 'Remove Extra Spaces & Blank Lines',
    shortTitle: 'Remove Extra Spaces',
    category: 'text-tools',
    description:
      'Collapse multiple consecutive spaces into single spaces, trim line edges, and clean up excessive blank lines in seconds.',
    keywords: ['whitespace remover', 'remove double spaces', 'remove blank lines', 'trim text', 'clean formatting'],
    relatedSlugs: ['remove-duplicate-lines', 'social-line-break-formatter', 'word-character-counter', 'remove-special-characters'],
    howToUse: [
      'Paste text containing accidental double spaces, tabs, or large gaps of empty lines.',
      'Choose whether to collapse multiple horizontal spaces and trim each line.',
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
    shortTitle: 'Text Case Converter',
    category: 'text-tools',
    popular: true,
    description:
      'Convert text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, and kebab-case instantly.',
    keywords: ['case converter', 'uppercase', 'lowercase', 'title case', 'camelcase', 'snake_case', 'kebab-case'],
    relatedSlugs: ['url-slug-generator', 'word-character-counter', 'remove-special-characters', 'find-and-replace-text'],
    howToUse: [
      'Paste or type your headings, sentences, or variable names into the Source Text field.',
      'Click any of the 7 case format tabs (UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, kebab-case).',
      'Copy the transformed output immediately using the Copy button.',
    ],
    examples: [
      {
        title: 'Converting Headings & Developer Identifiers',
        input: 'user account verification status',
        output: 'Title Case: User Account Verification Status | camelCase: userAccountVerificationStatus | snake_case: user_account_verification_status',
      },
    ],
    faqs: [
      {
        question: 'How does Title Case handle minor words like "of", "in", and "the"?',
        answer:
          'Our Title Case converter capitalizes principal words while keeping minor conjunctions, articles, and prepositions ("a", "an", "the", "in", "of", "for") lowercase unless they appear as the first or last word of the line.',
      },
      {
        question: 'Can I convert multiple variable names on separate lines at once?',
        answer:
          'Yes. The camelCase, snake_case, and kebab-case modes transform text line-by-line so you can convert an entire list of identifiers in bulk.',
      },
      {
        question: 'How does Sentence case work?',
        answer:
          'Sentence case converts the text to lowercase and automatically capitalizes the first letter of the paragraph and the first letter following every period, exclamation mark, or question mark.',
      },
    ],
    component: TextCaseConverterTool,
  },
  {
    slug: 'text-diff-checker',
    name: 'Text Difference Checker',
    shortTitle: 'Text Diff Checker',
    category: 'text-tools',
    description:
      'Compare original text against modified text line-by-line to spot additions, deletions, and edits with color-coded highlights.',
    keywords: ['diff checker', 'compare text', 'text difference', 'code diff', 'line comparison'],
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
    name: 'SEO URL Slug Generator',
    shortTitle: 'URL Slug Generator',
    category: 'text-tools',
    description:
      'Transform article titles and product names into clean, lowercase, hyphenated SEO URL slugs with optional stop-word removal.',
    keywords: ['url slug generator', 'seo slug', 'permalink generator', 'clean url', 'hyphenate title'],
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
    name: 'Find and Replace Text Online',
    shortTitle: 'Find & Replace Text',
    category: 'text-tools',
    description:
      'Search and replace words, phrases, or regular expression patterns across large text blocks with live match counts.',
    keywords: ['find and replace', 'search replace text', 'regex replace online', 'bulk text replace'],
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
    shortTitle: 'Alphabetical Line Sorter',
    category: 'text-tools',
    description:
      'Sort multi-line lists A to Z, Z to A, by natural numeric order, or by line character length with optional deduplication.',
    keywords: ['alphabetical sorter', 'sort lines online', 'a to z sorter', 'natural sort', 'sort by length'],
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
    name: 'Add Prefix & Suffix to Lines',
    shortTitle: 'Add Prefix & Suffix',
    category: 'text-tools',
    description:
      'Prepend custom prefixes, append suffixes, or add sequential line numbers to every line in a text list.',
    keywords: ['add prefix to lines', 'add suffix to lines', 'wrap lines', 'number lines', 'bulk line formatter'],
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
    name: 'Special Characters & Emoji Remover',
    shortTitle: 'Remove Special Characters',
    category: 'text-tools',
    description:
      'Strip emojis, symbols, non-ASCII characters, or punctuation from text while preserving allowed separators and clean alphanumeric content.',
    keywords: ['remove emojis from text', 'strip special characters', 'clean symbols', 'non-ascii remover', 'text sanitizer'],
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
    name: 'YouTube Chapter Timestamp Generator',
    shortTitle: 'YouTube Timestamp Generator',
    category: 'creator-tools',
    popular: true,
    description:
      'Build and validate YouTube video chapter timestamps with automatic checks for 00:00 start, chronological order, and 10-second minimum duration.',
    keywords: ['youtube chapter generator', 'youtube timestamps', 'video chapters formatter', '00:00 timestamp'],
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
    name: 'Instagram & LinkedIn Line Break Formatter',
    shortTitle: 'Social Line Break Formatter',
    category: 'creator-tools',
    description:
      'Format social media captions with collapse-proof blank lines so paragraphs stay cleanly spaced on Instagram, LinkedIn, and X.',
    keywords: ['instagram line break', 'linkedin post formatter', 'caption spacer', 'invisible space instagram'],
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
          'Yes. Both LinkedIn and X render U+2800 as an clean blank line without visible dots or weird symbols.',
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
    name: 'Social Media Character Limit Checker',
    shortTitle: 'Social Character Limit Checker',
    category: 'creator-tools',
    popular: true,
    description:
      'Check live character counts and remaining quotas simultaneously across X/Twitter, Instagram, LinkedIn, YouTube, and TikTok.',
    keywords: ['twitter character limit', 'linkedin post limit', 'instagram caption limit', 'youtube title length', 'social character counter'],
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
    name: 'Hashtag Cleaner & Duplicate Remover',
    shortTitle: 'Hashtag Cleaner',
    category: 'creator-tools',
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
    name: 'YouTube Description & Bio Safe-Previewer',
    shortTitle: 'Description Fold Previewer',
    category: 'creator-tools',
    description:
      'Preview exactly where YouTube descriptions, Instagram captions, and LinkedIn posts truncate before the "...more" button.',
    keywords: ['youtube description preview', 'above the fold preview', 'see more truncation', 'linkedin post fold'],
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
    name: 'Video Aspect Ratio & Resolution Calculator',
    shortTitle: 'Aspect Ratio Calculator',
    category: 'creator-tools',
    description:
      'Calculate exact pixel width and height for 16:9 widescreen, 9:16 Shorts/Reels, 1:1 square, 4:5 portrait, and custom video ratios.',
    keywords: ['aspect ratio calculator', '16:9 resolution', '9:16 shorts dimensions', 'video resolution calculator', 'pixel dimensions'],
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
    name: 'SRT Subtitle Cleaner & Text Extractor',
    shortTitle: 'SRT to Plain Text',
    category: 'creator-tools',
    description:
      'Strip sequence numbers, timecode lines, and styling tags from .SRT or .VTT subtitle files to extract clean spoken transcripts.',
    keywords: ['srt to text', 'subtitle cleaner', 'extract transcript from srt', 'remove srt timecodes', 'vtt to plain text'],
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
    name: 'Social Engagement Rate Calculator',
    shortTitle: 'Engagement Rate Calculator',
    category: 'creator-tools',
    description:
      'Calculate post or profile engagement rate (%) from likes, comments, shares, saves, and total followers or reach.',
    keywords: ['engagement rate calculator', 'instagram engagement calculator', 'social media er formula', 'engagement by reach'],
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
    name: 'Video Script Speaking Time Calculator',
    shortTitle: 'Script Speaking Time Calculator',
    category: 'creator-tools',
    description:
      'Estimate voiceover and video script speaking duration in minutes and seconds across slow, conversational, and fast WPM paces.',
    keywords: ['script timer', 'speaking time calculator', 'words to minutes speech', 'voiceover duration calculator', 'wpm timer'],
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
    name: 'UTM Campaign Link Builder',
    shortTitle: 'UTM Link Builder',
    category: 'creator-tools',
    description:
      'Generate properly URL-encoded campaign tracking links with utm_source, utm_medium, utm_campaign, utm_term, and utm_content.',
    keywords: ['utm builder', 'campaign url builder', 'utm parameter generator', 'marketing link tracker'],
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
    name: 'Discount & Final Price Calculator',
    shortTitle: 'Discount Calculator',
    category: 'calculators',
    popular: true,
    description:
      'Calculate final payable price, total savings, and effective discount percentage from single or stacked percentage and flat discounts.',
    keywords: ['discount calculator', 'sale price calculator', 'stacked discount calculator', 'double discount', 'percent off calculator'],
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
          'Yes. The math is currency-agnostic and works identically for USD, INR, EUR, GBP, or any decimal currency.',
      },
    ],
    component: DiscountCalculatorTool,
  },
  {
    slug: 'gst-calculator',
    name: 'GST Inclusive & Exclusive Calculator',
    shortTitle: 'GST Calculator',
    category: 'calculators',
    popular: true,
    description:
      'Add GST to net prices (Exclusive) or extract base price, CGST, and SGST from gross invoice totals (Inclusive) across 3%, 5%, 12%, 18%, 28%, or custom slabs.',
    keywords: ['gst calculator', 'gst inclusive calculator', 'reverse gst calculator', 'cgst sgst calculator', 'extract gst from total'],
    relatedSlugs: ['discount-calculator', 'profit-margin-calculator', 'percentage-calculator', 'freelance-hourly-rate-calculator'],
    howToUse: [
      'Select "GST Exclusive" to add tax on top of a base price, or "GST Inclusive" to extract the tax already embedded in a final invoice amount.',
      'Enter the monetary amount.',
      'Click a standard GST slab button (3%, 5%, 12%, 18%, or 28%) or type any custom tax percentage.',
      'Review the Net Base Price, Total GST, 50/50 CGST & SGST breakdown, and Gross Invoice Amount.',
    ],
    examples: [
      {
        title: 'Extracting 18% GST from an Inclusive Invoice of 11,800',
        input: 'Mode: GST Inclusive | Gross Amount: 11,800 | Rate: 18%',
        output: 'Net Base Price: 10,000.00 | Total GST: 1,800.00 (CGST 9%: 900.00, SGST 9%: 900.00)',
      },
    ],
    faqs: [
      {
        question: 'How do you calculate the base price from a GST-inclusive amount?',
        answer:
          'Divide the GST-inclusive total by (1 + GST Rate / 100). For example, at 18% GST, divide the total by 1.18 to get the exact pre-tax base amount. Simply subtracting 18% from the gross total would give an incorrect figure.',
      },
      {
        question: 'How are CGST and SGST split in intra-state transactions?',
        answer:
          'For intra-state supplies, total GST is split equally 50/50 between Central GST (CGST) and State GST (SGST). For an 18% slab, CGST is 9% and SGST is 9%.',
      },
      {
        question: 'Can I use a custom tax rate for VAT or international sales tax?',
        answer:
          'Yes. Type any percentage into the custom rate input box next to the preset slab buttons.',
      },
    ],
    component: GstCalculatorTool,
  },
  {
    slug: 'profit-margin-calculator',
    name: 'Profit Margin & Markup Calculator',
    shortTitle: 'Profit Margin Calculator',
    category: 'calculators',
    description:
      'Compute gross profit margin percentage, markup percentage, unit profit, and batch net profit from cost and selling price.',
    keywords: ['profit margin calculator', 'markup vs margin', 'gross margin formula', 'selling price profit calculator'],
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
    name: 'Loan Prepayment & Extra EMI Calculator',
    shortTitle: 'Loan Prepayment Calculator',
    category: 'calculators',
    description:
      'Simulate how extra monthly EMI payments or one-time lump-sum prepayments reduce total loan interest and shorten your tenure.',
    keywords: ['loan prepayment calculator', 'extra emi calculator', 'mortgage early payoff calculator', 'home loan interest saved'],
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
    name: 'Percentage & Marks Calculator',
    shortTitle: 'Percentage Calculator',
    category: 'calculators',
    popular: true,
    description:
      'Solve X% of Y, exam marks percentage (X out of Y), and percentage increase or decrease in one instant multi-mode workspace.',
    keywords: ['percentage calculator', 'exam marks percentage', 'percent change calculator', 'percentage increase decrease'],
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
    shortTitle: 'CGPA to Percentage',
    category: 'calculators',
    description:
      'Convert CGPA to percentage and percentage to CGPA using 9.5x (CBSE/UGC), 10x, 9.0x, or any custom university grading scale.',
    keywords: ['cgpa to percentage', 'percentage to cgpa', '9.5 multiplier cgpa', 'cbse cgpa converter', 'university grade converter'],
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
    name: 'Exact Age & Next Birthday Calculator',
    shortTitle: 'Exact Age Calculator',
    category: 'calculators',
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
    name: 'Date Difference & Working Days Calculator',
    shortTitle: 'Date Difference Calculator',
    category: 'calculators',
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
    name: 'Split Bill & Group Expense Calculator',
    shortTitle: 'Split Bill Calculator',
    category: 'calculators',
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
    shortTitle: 'Freelance Hourly Rate',
    category: 'calculators',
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
];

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
    return {
      title: 'UtilBox — 30+ Free Client-Side Text, Creator & Everyday Calculators',
      description:
        'Fast, private, 100% browser-based micro-tools for text formatting, social media creators, and everyday financial & date calculations. Zero sign-up or API delay.',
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
            '30+ free, 100% client-side browser micro-tools across text formatting, creator utilities, and smart decision calculators.',
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'UtilBox',
          url: `${CANONICAL_BASE}/`,
        },
      ],
    };
  }

  const category = getCategoryBySlug(pathname);
  if (category) {
    const categoryTools = getToolsByCategory(category.slug);
    return {
      title: `${category.name} — Free Online Browser Utilities | UtilBox`,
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
            name: t.name,
            url: `${CANONICAL_BASE}/${t.slug}`,
          })),
        },
      ],
    };
  }

  const tool = getToolBySlug(pathname);
  if (tool) {
    return {
      title: `${tool.name} — Free Online Utility | UtilBox`,
      description: `${tool.description} Runs 100% locally in your browser with instant results and zero data uploads.`,
      canonicalUrl,
      ogType: 'website',
      is404: false,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: tool.name,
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
      title: 'About UtilBox — Privacy-First Client-Side Browser Tools',
      description:
        'Learn how UtilBox runs 30+ text tools, creator utilities, and financial calculators 100% locally in your web browser with zero server uploads or API delays.',
    },
    '/privacy-policy': {
      title: 'Privacy Policy — Local Browser Processing & Cookie Disclosure | UtilBox',
      description:
        'Read the UtilBox Privacy Policy covering 100% client-side in-browser data processing, analytics and cookie practices, and advertising transparency.',
    },
    '/terms-of-use': {
      title: 'Terms of Use & Utility Disclaimer | UtilBox',
      description:
        'Review the Terms of Use, acceptable usage policy, and informational disclaimer for UtilBox client-side calculators and formatting utilities.',
    },
    '/contact': {
      title: 'Contact UtilBox — Tool Requests, Feedback & Support',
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
    description: 'The requested page could not be found. Browse all 30+ free browser tools on UtilBox.',
    canonicalUrl: `${CANONICAL_BASE}/`,
    ogType: 'website',
    is404: true,
    jsonLd: [],
  };
}

export function getAllValidRoutes(): string[] {
  const staticRoutes = [
    '/',
    '/text-tools',
    '/creator-tools',
    '/calculators',
    '/about',
    '/privacy-policy',
    '/terms-of-use',
    '/contact',
  ];
  const toolRoutes = toolsRegistry.map((t) => `/${t.slug}`);
  return [...staticRoutes, ...toolRoutes];
}

export function generateSitemapXml(): string {
  const lastmod = '2026-12-01';
  const routes = getAllValidRoutes();
  const urls = routes
    .map((route) => {
      const loc = route === '/' ? `${CANONICAL_BASE}/` : `${CANONICAL_BASE}${route}`;
      const priority =
        route === '/'
          ? '1.0'
          : ['/text-tools', '/creator-tools', '/calculators'].includes(route)
          ? '0.9'
          : ['/about', '/privacy-policy', '/terms-of-use', '/contact'].includes(route)
          ? '0.5'
          : '0.8';
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function generateRobotsTxt(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${CANONICAL_BASE}/sitemap.xml\n`;
}
