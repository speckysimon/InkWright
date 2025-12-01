-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_UserSettings" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "preferredLanguage" TEXT NOT NULL DEFAULT 'en-GB',
    "responseStyle" TEXT NOT NULL DEFAULT 'detailed',
    "preferredProvider" TEXT,
    "theme" TEXT NOT NULL DEFAULT 'dark',
    "emailNotifications" BOOLEAN NOT NULL DEFAULT true,
    "gdriveEnabled" BOOLEAN NOT NULL DEFAULT false,
    "gdriveRefreshToken" TEXT,
    "gdriveFolderId" TEXT,
    "currentTheme" TEXT NOT NULL DEFAULT 'dark',
    "customThemeColors" TEXT,
    "readerFontFamily" TEXT NOT NULL DEFAULT 'serif',
    "readerFontSize" INTEGER NOT NULL DEFAULT 18,
    "readerLineHeight" REAL NOT NULL DEFAULT 1.6,
    "readerBackground" TEXT NOT NULL DEFAULT '#f4f6fb',
    "readerTextColor" TEXT NOT NULL DEFAULT '#090b10',
    "readerWidth" TEXT NOT NULL DEFAULT 'readable',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "UserSettings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_UserSettings" ("createdAt", "emailNotifications", "gdriveEnabled", "gdriveFolderId", "gdriveRefreshToken", "id", "preferredLanguage", "preferredProvider", "readerBackground", "readerFontFamily", "readerFontSize", "readerLineHeight", "readerTextColor", "readerWidth", "responseStyle", "theme", "updatedAt", "userId") SELECT "createdAt", "emailNotifications", "gdriveEnabled", "gdriveFolderId", "gdriveRefreshToken", "id", "preferredLanguage", "preferredProvider", "readerBackground", "readerFontFamily", "readerFontSize", "readerLineHeight", "readerTextColor", "readerWidth", "responseStyle", "theme", "updatedAt", "userId" FROM "UserSettings";
DROP TABLE "UserSettings";
ALTER TABLE "new_UserSettings" RENAME TO "UserSettings";
CREATE UNIQUE INDEX "UserSettings_userId_key" ON "UserSettings"("userId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
