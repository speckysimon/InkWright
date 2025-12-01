# Testing Settings API

## Prerequisites

1. **Start the API server:**
```bash
cd apps/api
npm run start:dev
```

2. **Login to get a token:**
```bash
curl -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "william@inkwright.com",
    "password": "password123"
  }'
```

Save the token from the response.

---

## Test 1: Get Settings

**Request:**
```bash
curl -X GET http://localhost:4000/settings \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "preferredLanguage": "en-GB",
  "responseStyle": "detailed",
  "preferredProvider": null,
  "theme": "dark",
  "emailNotifications": true,
  "gdriveEnabled": false,
  "gdriveRefreshToken": null,
  "gdriveFolderId": null,
  "currentTheme": "dark",
  "customThemeColors": null,
  "readerFontFamily": "serif",
  "readerFontSize": 18,
  "readerLineHeight": 1.6,
  "readerBackground": "#f4f6fb",
  "readerTextColor": "#090b10",
  "readerWidth": "readable",
  "createdAt": "2025-12-01T...",
  "updatedAt": "2025-12-01T..."
}
```

✅ **Pass:** Returns user settings with default values
❌ **Fail:** Returns 401 or error

---

## Test 2: Update Theme to Sepia

**Request:**
```bash
curl -X PUT http://localhost:4000/settings/theme \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "currentTheme": "sepia"
  }'
```

**Expected Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "currentTheme": "sepia",
  ...
}
```

✅ **Pass:** Returns updated settings with currentTheme = "sepia"
❌ **Fail:** Returns error or theme not updated

---

## Test 3: Update Custom Theme

**Request:**
```bash
curl -X PUT http://localhost:4000/settings/theme \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "currentTheme": "custom",
    "customThemeColors": "{\"background\":\"#1a1a2e\",\"cardBackground\":\"#16213e\",\"border\":\"#0f3460\",\"textPrimary\":\"#e94560\",\"textSecondary\":\"#f4f4f4\",\"textMuted\":\"#a0a0a0\",\"accent\":\"#e94560\",\"accentHover\":\"#d63447\",\"accentActive\":\"#c02739\"}"
  }'
```

**Expected Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "currentTheme": "custom",
  "customThemeColors": "{\"background\":\"#1a1a2e\",...}",
  ...
}
```

✅ **Pass:** Returns updated settings with custom colors
❌ **Fail:** Returns error or colors not saved

---

## Test 4: Update Reader Settings

**Request:**
```bash
curl -X PUT http://localhost:4000/settings/reader \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "readerFontFamily": "sans-serif",
    "readerFontSize": 20,
    "readerLineHeight": 1.8,
    "readerBackground": "#f0f0f0",
    "readerTextColor": "#1a1a1a"
  }'
```

**Expected Response:**
```json
{
  "id": "uuid",
  "userId": "uuid",
  "readerFontFamily": "sans-serif",
  "readerFontSize": 20,
  "readerLineHeight": 1.8,
  "readerBackground": "#f0f0f0",
  "readerTextColor": "#1a1a1a",
  ...
}
```

✅ **Pass:** Returns updated reader settings
❌ **Fail:** Returns error or settings not updated

---

## Test 5: Verify Persistence

**Steps:**
1. Update theme to "midnight"
2. Get settings again
3. Verify theme is still "midnight"

**Request 1:**
```bash
curl -X PUT http://localhost:4000/settings/theme \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{"currentTheme": "midnight"}'
```

**Request 2:**
```bash
curl -X GET http://localhost:4000/settings \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Expected:** currentTheme should be "midnight" in the GET response

✅ **Pass:** Theme persists in database
❌ **Fail:** Theme reverts to default

---

## Test 6: Frontend Integration

**Steps:**
1. Open browser to http://localhost:3005
2. Login with william@inkwright.com / password123
3. Open browser console
4. Check localStorage:
```javascript
localStorage.getItem('inkwright-theme')
```
5. Go to Settings page
6. Change theme to "forest"
7. Check localStorage again
8. Refresh page
9. Verify theme is still "forest"

✅ **Pass:** Theme loads from API and persists
❌ **Fail:** Theme doesn't load or doesn't persist

---

## Test 7: Cross-Device Sync

**Steps:**
1. Login on Device 1 (or browser 1)
2. Change theme to "sepia"
3. Login on Device 2 (or incognito window)
4. Verify theme is "sepia"

✅ **Pass:** Theme syncs across devices
❌ **Fail:** Theme doesn't sync

---

## Test 8: Unauthorized Access

**Request:**
```bash
curl -X GET http://localhost:4000/settings
```

**Expected Response:**
```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

✅ **Pass:** Returns 401 without token
❌ **Fail:** Returns settings without authentication

---

## Test 9: Invalid Theme

**Request:**
```bash
curl -X PUT http://localhost:4000/settings/theme \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "currentTheme": "invalid-theme"
  }'
```

**Expected:** Should still save (no validation yet)

✅ **Pass:** Saves any string value
❌ **Fail:** Returns validation error

**Note:** Add validation in future if needed

---

## Test 10: Settings Auto-Creation

**Steps:**
1. Create a new user
2. Login with new user
3. GET /settings
4. Verify settings are auto-created with defaults

✅ **Pass:** Settings created automatically
❌ **Fail:** Returns error or null

---

## Quick Test Script

Save this as `test-settings.sh`:

```bash
#!/bin/bash

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

# Login and get token
echo "Logging in..."
TOKEN=$(curl -s -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"william@inkwright.com","password":"password123"}' \
  | grep -o '"token":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  echo -e "${RED}❌ Login failed${NC}"
  exit 1
fi

echo -e "${GREEN}✅ Login successful${NC}"
echo "Token: ${TOKEN:0:20}..."

# Test 1: Get Settings
echo -e "\nTest 1: Get Settings"
RESPONSE=$(curl -s -X GET http://localhost:4000/settings \
  -H "Authorization: Bearer $TOKEN")

if echo "$RESPONSE" | grep -q "currentTheme"; then
  echo -e "${GREEN}✅ Get settings works${NC}"
else
  echo -e "${RED}❌ Get settings failed${NC}"
  echo "$RESPONSE"
fi

# Test 2: Update Theme
echo -e "\nTest 2: Update Theme to Sepia"
RESPONSE=$(curl -s -X PUT http://localhost:4000/settings/theme \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"currentTheme":"sepia"}')

if echo "$RESPONSE" | grep -q '"currentTheme":"sepia"'; then
  echo -e "${GREEN}✅ Update theme works${NC}"
else
  echo -e "${RED}❌ Update theme failed${NC}"
  echo "$RESPONSE"
fi

# Test 3: Verify Persistence
echo -e "\nTest 3: Verify Persistence"
RESPONSE=$(curl -s -X GET http://localhost:4000/settings \
  -H "Authorization: Bearer $TOKEN")

if echo "$RESPONSE" | grep -q '"currentTheme":"sepia"'; then
  echo -e "${GREEN}✅ Theme persists${NC}"
else
  echo -e "${RED}❌ Theme doesn't persist${NC}"
  echo "$RESPONSE"
fi

echo -e "\n${GREEN}All tests completed!${NC}"
```

**Run:**
```bash
chmod +x test-settings.sh
./test-settings.sh
```

---

## Expected Results

All tests should pass:
- ✅ Get settings returns user settings
- ✅ Update theme saves to database
- ✅ Custom theme colors save correctly
- ✅ Reader settings update
- ✅ Settings persist across requests
- ✅ Frontend loads theme from API
- ✅ Theme syncs across devices
- ✅ Unauthorized requests blocked
- ✅ Settings auto-create for new users

---

## Troubleshooting

### Error: "Cannot find module './settings.service'"
**Fix:** Restart the dev server
```bash
cd apps/api
npm run start:dev
```

### Error: 401 Unauthorized
**Fix:** Get a fresh token - tokens may expire
```bash
curl -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"william@inkwright.com","password":"password123"}'
```

### Error: "Cannot find module '../prisma/prisma.module'"
**Fix:** Already created - restart server

### Settings not persisting
**Fix:** Check database file exists
```bash
ls -la apps/api/prisma/dev.db
```

---

## Success Criteria

✅ All API endpoints respond correctly
✅ Theme saves to database
✅ Theme loads on login
✅ Theme syncs across devices
✅ Frontend integration works
✅ No console errors

**Status:** Ready to test! 🧪
