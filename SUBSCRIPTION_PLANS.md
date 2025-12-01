# InkWright Subscription Plans & Admin Features

## Subscription Tiers

### Free Plan
- **Monthly Tokens:** 10,000
- **Max Projects:** 3
- **Max References:** 10 documents
- **Features:**
  - Basic chapter editing
  - PROOFING tool access
  - CANON checker (limited)
  - Analysis history (30 days)
  - Community support

### Silver Plan ($19/month)
- **Monthly Tokens:** 50,000
- **Max Projects:** 10
- **Max References:** 50 documents
- **Features:**
  - All Free features
  - HISTORY tool (historical accuracy)
  - CHARACTER_CREATOR tool
  - LOCATION_CREATOR tool
  - Analysis history (90 days)
  - Priority support
  - Export to PDF/DOCX

### Gold Plan ($49/month)
- **Monthly Tokens:** 150,000
- **Max Projects:** 30
- **Max References:** 200 documents
- **Features:**
  - All Silver features
  - TIMELINE_GENERATOR tool
  - TIMELINE_BUILDER (infinite canvas)
  - Analysis history (unlimited)
  - Priority AI processing
  - Advanced analytics
  - Email support

### Platinum Plan ($99/month)
- **Monthly Tokens:** 500,000
- **Max Projects:** Unlimited
- **Max References:** Unlimited
- **Features:**
  - All Gold features
  - White-label options
  - API access
  - Custom AI model selection
  - Dedicated support
  - Team collaboration (coming soon)
  - Custom integrations

## Token Usage by Tool

| Tool | Avg Tokens per Analysis |
|------|------------------------|
| PROOFING | 2,000 - 4,000 |
| CANON | 1,500 - 3,000 |
| HISTORY | 2,500 - 5,000 |
| CHARACTER_CREATOR | 1,000 - 2,000 |
| LOCATION_CREATOR | 1,000 - 2,000 |
| TIMELINE_GENERATOR | 3,000 - 6,000 |
| Editor Chat (per message) | 500 - 1,500 |

## Admin Panel Features

### Dashboard
- **Real-time Metrics:**
  - Total users by plan
  - Active users (last 24h, 7d, 30d)
  - Total analyses today/this month
  - Token usage by plan
  - Cost breakdown by provider
  - Revenue tracking
  - Error rate monitoring

### API Key Management
- **Provider Configuration:**
  - Add/edit/delete AI providers (Anthropic, OpenAI, Gemini)
  - Encrypted API key storage (AES-256)
  - Set fallback priority order
  - Enable/disable providers
  - Configure default parameters (temperature, max_tokens)

- **Model Management:**
  - Add/edit available models per provider
  - Set cost per 1k tokens
  - Enable/disable specific models
  - Set max context window
  - Configure streaming support

### Subscription Management
- **Plan Configuration:**
  - Create/edit subscription tiers
  - Set token limits and pricing
  - Define feature access per plan
  - Activate/deactivate plans

- **User Management:**
  - View all users with plan details
  - Change user subscription plans
  - View usage statistics per user
  - Reset monthly token counters
  - Manually adjust limits

### Usage & Cost Tracking
- **Analytics:**
  - Token usage by user/plan/tool
  - Cost breakdown by provider/model
  - Response time metrics
  - Error rate analysis
  - Peak usage times
  - Export reports (CSV, PDF)

- **Billing Insights:**
  - Monthly revenue by plan
  - Cost per user analysis
  - Profit margins
  - Churn rate tracking
  - Upgrade/downgrade trends

### Audit Log
- **Track Admin Actions:**
  - API key changes
  - User plan modifications
  - Provider configuration updates
  - Model activations/deactivations
  - Timestamp, admin user, IP address
  - Before/after values for changes

## Cost Calculation

### Provider Pricing (as of 2024)
- **Anthropic Claude:**
  - Sonnet 4: $3.00 / 1M input tokens, $15.00 / 1M output tokens
  - Opus 4: $15.00 / 1M input tokens, $75.00 / 1M output tokens

- **OpenAI:**
  - GPT-4 Turbo: $10.00 / 1M input tokens, $30.00 / 1M output tokens
  - GPT-4o: $5.00 / 1M input tokens, $15.00 / 1M output tokens

- **Google Gemini:**
  - Gemini Pro: $0.50 / 1M input tokens, $1.50 / 1M output tokens
  - Gemini Ultra: $7.00 / 1M input tokens, $21.00 / 1M output tokens

### Cost Tracking
- Each `AIAnalysis` record stores:
  - Tokens used (input + output)
  - Provider and model used
  - Calculated cost in USD
  - Timestamp for monthly aggregation

- Admin dashboard shows:
  - Real-time cost per analysis
  - Daily/monthly cost totals
  - Cost per user/plan
  - Profit margins (revenue - AI costs)

## Implementation Notes

### Database Structure
- **Workspace DB (`dev.db`):** User content, chapters, analyses, references
- **Admin DB (`admin.db`):** API keys, metrics, admin users, subscription plans

### Security
- API keys encrypted with AES-256
- Separate admin authentication
- Audit log for all sensitive operations
- Rate limiting on API endpoints
- RBAC for admin panel access

### Token Reset Logic
- Monthly token counters reset on user's `resetDate`
- Automatic reset via cron job (runs daily)
- Manual reset available in admin panel
- Usage logs preserved for analytics

### Fallback Strategy
- Providers ordered by priority (0 = highest)
- If primary fails, try next in priority order
- Log failures for monitoring
- Alert admins on repeated failures
