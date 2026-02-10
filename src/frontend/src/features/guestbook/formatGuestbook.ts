import type { Time, EnhancedGuestbookEntry } from '../../backend';

/**
 * Shorten a principal ID for display
 * Shows first 5 and last 3 characters with ellipsis
 */
export function shortenPrincipal(principal: string): string {
  if (principal.length <= 12) return principal;
  return `${principal.slice(0, 5)}...${principal.slice(-3)}`;
}

/**
 * Format a timestamp (nanoseconds since epoch) into a human-friendly relative time
 */
export function formatTimestamp(timestamp: Time): string {
  // Convert nanoseconds to milliseconds
  const timestampMs = Number(timestamp) / 1_000_000;
  const now = Date.now();
  const diffMs = now - timestampMs;
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) {
    return 'just now';
  } else if (diffMinutes < 60) {
    return `${diffMinutes} minute${diffMinutes !== 1 ? 's' : ''} ago`;
  } else if (diffHours < 24) {
    return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
  } else if (diffDays < 7) {
    return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
  } else {
    // For older messages, show the actual date
    const date = new Date(timestampMs);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined,
    });
  }
}

/**
 * Get the author label for a guestbook entry
 * Uses display name if available, otherwise falls back to shortened principal
 */
export function getEntryAuthorLabel(entry: EnhancedGuestbookEntry): string {
  if (entry.displayName && entry.displayName.trim() && entry.displayName !== 'Anonymous' && entry.displayName !== 'Unknown') {
    return entry.displayName;
  }
  return shortenPrincipal(entry.user.toString());
}

/**
 * Get the avatar initial for a guestbook entry
 * Uses first character of display name if available, otherwise first character of shortened principal
 */
export function getEntryAvatarInitial(entry: EnhancedGuestbookEntry): string {
  const label = getEntryAuthorLabel(entry);
  return label.charAt(0).toUpperCase();
}

/**
 * Format quiz score for display in guestbook entries
 * Returns a user-friendly label showing score/total or a fallback message
 */
export function formatQuizScore(entry: EnhancedGuestbookEntry): string {
  // Check if score data is present and valid
  if (entry.totalQuestions && Number(entry.totalQuestions) > 0) {
    return `Score: ${entry.score}/${entry.totalQuestions}`;
  }
  // Fallback when no quiz has been taken
  return 'Score: Not taken yet';
}
