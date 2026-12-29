import { getI18nConfig } from "emdash";

const DEFAULT_LOCALE = "ja";
const DEFAULT_DATE_LOCALE = "ja-JP";

/**
 * The default locale from the site's Astro `i18n` config, if it names a
 * language this runtime can format. Defaults to Japanese ("ja").
 */
export function getSiteLocale(): string {
	const locale = getI18nConfig()?.defaultLocale;
	if (!locale) return DEFAULT_LOCALE;
	try {
		return Intl.DateTimeFormat.supportedLocalesOf(locale)[0] ?? DEFAULT_LOCALE;
	} catch {
		return DEFAULT_LOCALE;
	}
}

/**
 * Formats a date in Japanese (e.g. "2026年12月24日") by default.
 */
export function formatDate(
	date: Date,
	_month: "long" | "short" = "long",
): string {
	const locale = getSiteLocale();
	const dateLocale = locale === "ja" ? DEFAULT_DATE_LOCALE : locale;
	return date.toLocaleDateString(dateLocale, {
		year: "numeric",
		month: "long",
		day: "numeric",
	});
}
