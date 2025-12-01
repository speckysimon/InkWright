# InkWright Plagiarism Checker

## Overview
Comprehensive plagiarism detection to ensure originality and protect against accidental content similarity.

---

## Purpose

### Why Plagiarism Checking Matters

**For Authors:**
- ✅ Verify originality before publication
- ✅ Catch accidental similarities to existing works
- ✅ Protect against subconscious copying
- ✅ Peace of mind for self-published authors
- ✅ Professional due diligence

**Common Scenarios:**
1. **Accidental Similarity** - Unintentionally using similar phrases or plot points
2. **Subconscious Influence** - Remembering and reusing content you've read
3. **Common Tropes** - Distinguishing between tropes and plagiarism
4. **Research Material** - Ensuring proper paraphrasing of research
5. **Collaboration** - Verifying co-authored work is original

---

## Features

### 1. Multi-Service Integration

**Primary Services:**
- **Copyleaks** - Comprehensive plagiarism detection
- **Turnitin** - Academic and published works database
- **AI Detection** - Check for AI-generated content
- **Internal Database** - Check against other InkWright users (opt-in)

**Hybrid Approach:**
- Use multiple services for comprehensive coverage
- Compare results across services
- Provide confidence score

### 2. Check Types

#### Full Chapter Check
- Analyze entire chapter (up to 10,000 words)
- Deep scan against billions of sources
- Detailed similarity report
- Cost: ~$0.10-0.30 per chapter

#### Quick Scan
- Check suspicious passages (up to 1,000 words)
- Fast results (< 1 minute)
- Basic similarity detection
- Cost: ~$0.01-0.05 per scan

#### Batch Check
- Check multiple chapters at once
- Discounted rate for bulk
- Queue-based processing
- Cost: ~$0.08 per chapter (bulk discount)

### 3. Detection Capabilities

**What It Checks:**
- ✅ Published books and articles
- ✅ Online content (websites, blogs)
- ✅ Academic papers
- ✅ News articles
- ✅ Other manuscripts (with permission)
- ✅ AI-generated content patterns
- ✅ Paraphrased content
- ✅ Translated content

**What It Doesn't Flag:**
- ✅ Common phrases and idioms
- ✅ Genre conventions and tropes
- ✅ Historical facts
- ✅ Quotes (when properly attributed)
- ✅ Your own previous work (if registered)

---

## Results & Scoring

### Originality Score

**Scale: 0-100**
- **95-100** - Excellent (Highly original)
- **85-94** - Good (Minor similarities)
- **70-84** - Fair (Some similarities, review needed)
- **50-69** - Poor (Significant similarities, revise)
- **0-49** - Critical (Major plagiarism concerns)

### Match Details

**For Each Match Found:**
```json
{
  "source": "The Lord of the Rings by J.R.R. Tolkien",
  "similarity": 87.5,
  "matchedText": "The fog clung to the mountains like a shroud",
  "originalText": "The mist clung to the peaks like a veil",
  "url": "https://example.com/source",
  "type": "paraphrase",
  "severity": "medium",
  "context": "Chapter 3, Page 45"
}
```

**Match Types:**
- **Exact** - Word-for-word copy
- **Paraphrase** - Similar meaning, different words
- **Structural** - Same plot structure or scene composition
- **Thematic** - Similar themes or concepts

**Severity Levels:**
- **Low** - Common phrases, acceptable similarity
- **Medium** - Notable similarity, review recommended
- **High** - Significant similarity, revision needed
- **Critical** - Likely plagiarism, must address

---

## User Interface

### Plagiarism Check Page

```
Plagiarism Checker

Current Chapter: Chapter 3 - The Fog Over Komárom
Word Count: 2,847 words
Status: EDITED

┌─────────────────────────────────────────┐
│                                         │
│  Check Type:                            │
│  ⚫ Full Chapter Check ($0.25)          │
│  ⚪ Quick Scan ($0.03)                  │
│  ⚪ Batch Check (multiple chapters)     │
│                                         │
│  Services:                              │
│  ☑ Copyleaks (recommended)              │
│  ☑ AI Detection                         │
│  ☐ Turnitin (academic only)             │
│  ☐ Internal Database (opt-in)           │
│                                         │
│  [Run Plagiarism Check]                 │
│                                         │
└─────────────────────────────────────────┘

Previous Checks:
• Nov 30, 2025 - Score: 96/100 ✓
• Nov 15, 2025 - Score: 94/100 ✓
```

### Results View

```
Plagiarism Check Results

Chapter: Chapter 3 - The Fog Over Komárom
Checked: Dec 1, 2025 at 8:20 PM
Service: Copyleaks + AI Detection

┌─────────────────────────────────────────┐
│                                         │
│  ORIGINALITY SCORE                      │
│                                         │
│         93 / 100                        │
│                                         │
│  ████████████████████░ Excellent        │
│                                         │
│  Your work is highly original with      │
│  only minor similarities found.         │
│                                         │
└─────────────────────────────────────────┘

Summary:
• Total Sources Checked: 8.2 billion
• Matches Found: 3
• Highest Similarity: 12.5%
• AI Content Detected: 0%

─────────────────────────────────────────

Matches Found (3):

1. Medium Severity - 12.5% similarity
   Source: "The Danube Chronicles" by Various Authors
   
   Your Text:
   "The fog clung to the Danube like a shroud"
   
   Matched Text:
   "Mist hung over the Danube like a veil"
   
   Analysis: Common atmospheric description for Danube 
   settings. Acceptable similarity given genre conventions.
   
   [View Full Context] [Mark as Acceptable] [Revise]

2. Low Severity - 8.3% similarity
   Source: Historical text about Komárom Fortress
   
   Your Text:
   "Komárom's stone walls rose from the mist"
   
   Matched Text:
   "The stone walls of Komárom fortress"
   
   Analysis: Historical fact, not plagiarism.
   
   [View Full Context] [Mark as Acceptable]

3. Low Severity - 5.2% similarity
   Source: Generic medieval fiction tropes
   
   Analysis: Common genre conventions, acceptable.
   
   [View Details]

─────────────────────────────────────────

Actions:
[Download Report (PDF)] [Check Another Chapter] [Done]

Recommendations:
✓ Your work is original and ready for publication
✓ Minor similarities are within acceptable range
✓ No action required
```

### Batch Check View

```
Batch Plagiarism Check

Select Chapters to Check:

☑ Chapter 1 - The Awakening (2,456 words)
☑ Chapter 2 - First Flight (3,102 words)
☑ Chapter 3 - The Fog Over Komárom (2,847 words)
☐ Chapter 4 - Betrayal (3,891 words)
☐ Chapter 5 - The Siege (4,223 words)

Selected: 3 chapters (8,405 words total)
Estimated Cost: $0.24 (bulk discount applied)
Estimated Time: 5-10 minutes

[Check Selected Chapters]

─────────────────────────────────────────

Batch Results:

Chapter 1: ✓ 97/100 - Excellent
Chapter 2: ✓ 95/100 - Excellent
Chapter 3: ⚠ 88/100 - Good (review recommended)

[View Detailed Reports]
```

---

## Integration with Editor Workflow

### When to Check

**Recommended Checkpoints:**
1. **Before POLISHED status** - Catch issues early
2. **Before PUBLISHED status** - Final verification
3. **After major revisions** - Verify changes are original
4. **Before EPUB export** - Pre-publication check

**Status Requirements (Optional):**
- Can require plagiarism check score ≥ 90 for PUBLISHED status
- Configurable in project settings
- Warning if not checked before publishing

### Editor Integration

```
Chapter 3: The Fog Over Komárom

Status: [POLISHED] (green badge)
Score: 9.3 / 10 ✓
Plagiarism: ⚠ Not Checked

Actions:
[Run Final Analysis] [Check Plagiarism] [Publish Chapter]

Warning: This chapter hasn't been checked for plagiarism.
Recommended before publishing.

[Check Now] [Skip and Publish Anyway]
```

---

## Database Schema

### PlagiarismCheck Model
```prisma
model PlagiarismCheck {
  id          String   @id
  chapterId   String
  userId      String
  projectId   String
  
  // Check details
  textChecked String   // Text that was checked
  wordCount   Int
  
  // Results
  overallScore Float    // 0-100 (100 = original)
  matchesFound Int
  highestMatch Float?   // Highest similarity %
  
  // Detailed results
  matches     String?  // JSON array of matches
  
  // Service used
  service     String   // copyleaks, turnitin, etc.
  cost        Float
  
  // Status
  status      String   // pending, completed, failed
  errorMessage String?
  
  createdAt   DateTime
  
  chapter     Chapter
  user        User
  project     Project
}
```

---

## API Endpoints

### Plagiarism Checks
- `POST /api/plagiarism/check` - Run plagiarism check
- `GET /api/plagiarism/:id` - Get check results
- `GET /api/chapters/:id/plagiarism` - Get chapter's checks
- `POST /api/plagiarism/batch` - Batch check multiple chapters
- `GET /api/plagiarism/history` - User's check history

### Match Management
- `POST /api/plagiarism/:id/matches/:matchId/accept` - Mark match as acceptable
- `POST /api/plagiarism/:id/matches/:matchId/revise` - Flag for revision
- `GET /api/plagiarism/:id/report` - Download PDF report

---

## Service Integration

### Copyleaks API
```javascript
// Example integration
const checkPlagiarism = async (text) => {
  const response = await copyleaks.submit({
    text: text,
    properties: {
      webhookUrl: 'https://inkwright.com/api/plagiarism/webhook',
      scanMethod: 'full',
      includeAI: true,
      excludeQuotes: true,
      excludeReferences: true
    }
  });
  
  return response.scanId;
};
```

### AI Detection
```javascript
// Check for AI-generated content
const checkAIContent = async (text) => {
  const response = await aiDetector.analyze({
    text: text,
    model: 'gpt-detector-v2'
  });
  
  return {
    isAI: response.probability > 0.8,
    confidence: response.probability,
    sections: response.highlightedSections
  };
};
```

---

## Cost Structure

### Per-Check Pricing

| Check Type | Words | Cost | Time |
|------------|-------|------|------|
| Quick Scan | Up to 1,000 | $0.03 | < 1 min |
| Full Chapter | Up to 10,000 | $0.25 | 3-5 min |
| Batch (per chapter) | Up to 10,000 | $0.20 | 5-10 min |
| AI Detection | Any | $0.02 | < 1 min |

### Subscription Inclusions

**Free Plan:**
- 0 plagiarism checks/month
- Must purchase individually

**Silver Plan ($19/mo):**
- 5 full checks/month included
- Unlimited quick scans
- $0.20 per additional check

**Gold Plan ($49/mo):**
- 20 full checks/month included
- Unlimited quick scans
- $0.15 per additional check

**Platinum Plan ($99/mo):**
- Unlimited plagiarism checks
- Priority processing
- Advanced AI detection

---

## Privacy & Ethics

### User Data Protection
- ✅ Checked text is NOT stored by external services
- ✅ Results stored in InkWright database only
- ✅ User can delete check history anytime
- ✅ No sharing with other users without permission

### Internal Database (Opt-In)
**Feature:** Check against other InkWright manuscripts

**How It Works:**
- Users opt-in to contribute their published work
- Only PUBLISHED chapters are included
- Helps detect accidental copying within community
- User retains all rights to their work

**Privacy:**
- Opt-in only (default: OFF)
- Can opt-out anytime
- Only checks similarity, doesn't expose full text
- Respects copyright

---

## False Positives & Handling

### Common False Positives

**1. Historical Facts**
- "Komárom fortress on the Danube"
- Solution: Auto-exclude historical references

**2. Common Phrases**
- "The fog rolled in"
- Solution: Exclude phrases < 5 words

**3. Genre Conventions**
- "The hero's journey"
- Solution: Genre-specific exclusion lists

**4. Your Own Work**
- Previous books by same author
- Solution: Register your published works

### User Controls

**Exclusions:**
- Add sources to ignore list
- Exclude specific phrases
- Exclude your own published works
- Exclude common genre tropes

---

## Workflow Example

### Example: Checking Before Publication

**Step 1: Prepare Chapter**
1. Chapter reaches POLISHED status
2. Score: 9.4 / 10 ✓
3. Ready to publish

**Step 2: Run Plagiarism Check**
1. Click "Check Plagiarism"
2. Select "Full Chapter Check"
3. Enable Copyleaks + AI Detection
4. Cost: $0.25
5. Click "Run Check"

**Step 3: Wait for Results**
1. Processing: 3-5 minutes
2. Email notification when complete
3. Return to chapter page

**Step 4: Review Results**
1. Score: 93/100 ✓
2. 3 matches found (all low severity)
3. Review each match
4. Mark acceptable or revise

**Step 5: Take Action**
- If score ≥ 90: Proceed to publish
- If score < 90: Review and revise matches
- If score < 70: Significant revision needed

**Step 6: Publish**
1. Plagiarism check passed ✓
2. AI score ≥ 9.2 ✓
3. Click "Publish Chapter"
4. Chapter locked and ready for EPUB

---

## Admin Dashboard

### Plagiarism Metrics

```
Admin > Plagiarism Checks

Overview (Last 30 Days):
• Total Checks: 1,247
• Average Score: 94.3 / 100
• Checks Failed: 12 (0.96%)
• Cost: $312.50

By Plan:
• Free: 0 checks
• Silver: 423 checks (avg 8.5/user)
• Gold: 687 checks (avg 22.9/user)
• Platinum: 137 checks (unlimited)

Top Issues:
• Common phrases: 45%
• Historical facts: 30%
• Genre conventions: 15%
• Actual concerns: 10%

Service Performance:
• Copyleaks: 98.5% success rate
• AI Detection: 99.2% success rate
• Average processing time: 4.2 minutes
```

---

## Success Metrics

### User Adoption
- Checks per user per month
- Percentage of chapters checked
- Checks before vs. after publication

### Quality Metrics
- Average originality scores
- False positive rate
- User satisfaction with results

### Business Metrics
- Revenue from plagiarism checks
- Conversion to higher tiers
- Cost per check vs. price charged

---

This comprehensive plagiarism checker ensures authors can publish with confidence! ✅📚
