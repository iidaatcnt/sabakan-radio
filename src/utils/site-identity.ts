/** Resolved media reference from getSiteSettings() */
export interface MediaReference {
	mediaId: string;
	alt?: string;
	url?: string;
}

export interface BlogSiteIdentitySettings {
	title?: string;
	tagline?: string;
	logo?: MediaReference;
	favicon?: MediaReference;
}

export const DEFAULT_SITE_TITLE = "未来にモテるITライフ";
export const DEFAULT_SITE_TAGLINE =
	"AI・クラウド・エンジニアリングを楽しく語るテックラジオ『未来にモテるITライフ』（stand.fm）の放送アーカイブ";

const STOCK_TITLES = new Set(["my blog", "blog starter"]);
const STOCK_TAGLINES = new Set([
	"thoughts, stories, and ideas.",
	"thoughts on building for the web",
]);

export function resolveBlogSiteIdentity(settings?: BlogSiteIdentitySettings) {
	const rawTitle = settings?.title?.trim() ?? "";
	const rawTagline = settings?.tagline?.trim() ?? "";

	const siteTitle =
		rawTitle && !STOCK_TITLES.has(rawTitle.toLowerCase())
			? rawTitle
			: DEFAULT_SITE_TITLE;
	const siteTagline =
		rawTagline && !STOCK_TAGLINES.has(rawTagline.toLowerCase())
			? rawTagline
			: DEFAULT_SITE_TAGLINE;

	return {
		siteTitle,
		siteTagline,
		siteLogo: settings?.logo?.url ? settings.logo : null,
	};
}

const DEFAULT_MENU_LABEL_MAP: Record<string, string> = {
	home: "ホーム",
	posts: "記事一覧",
	"all posts": "記事一覧",
	blog: "記事一覧",
	archive: "アーカイブ",
	about: "番組について",
	search: "検索",
};

/**
 * Maps default EmDash starter English menu labels into natural Japanese while
 * preserving any custom labels configured in the CMS.
 */
export function localizeMenuLabel(label: string): string {
	const trimmed = label.trim();
	const mapped = DEFAULT_MENU_LABEL_MAP[trimmed.toLowerCase()];
	return mapped ?? trimmed;
}

const DEFAULT_WIDGET_TITLE_MAP: Record<string, string> = {
	search: "検索",
	categories: "カテゴリー",
	tags: "タグ",
	"recent posts": "最新の記事",
	archives: "月別アーカイブ",
	about: "このサイトについて",
};

export function localizeWidgetTitle(title: string): string {
	const trimmed = title.trim();
	return DEFAULT_WIDGET_TITLE_MAP[trimmed.toLowerCase()] ?? trimmed;
}
