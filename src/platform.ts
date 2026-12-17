/** The only place that knows which devices can create reminders. No `obsidian` import, so tests can load it. */

/**
 * Reminders are created through `osascript` and EventKit, which exist on macOS desktop only.
 * `isMobile` is checked as well: an iPad can report itself as a Mac, and Obsidian's mobile
 * emulation on a Mac keeps `isDesktopApp` true.
 */
export function canCreateHere(p: { isMacOS: boolean; isDesktopApp: boolean; isMobile: boolean }): boolean {
	return p.isMacOS && p.isDesktopApp && !p.isMobile;
}

export const UNSUPPORTED_NOTICE = 'Apple Reminders works only on Mac, not on iPhone or iPad.';
