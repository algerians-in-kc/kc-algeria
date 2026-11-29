import { redirect } from '@sveltejs/kit';
import { isLocale, getMessages, localeMeta, DEFAULT_LOCALE } from '$lib/i18n/index';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = ({ params, url }) => {
	// If the first path segment isn't a known locale, the link was written
	// without a language prefix (e.g. "/contact" instead of "/en/contact").
	// Treat the whole path as a non-localized route and send it to the default
	// locale, so these links resolve instead of 404-ing. This runs on both
	// server loads and client-side navigations, so it catches every bare link.
	if (!isLocale(params.lang)) {
		throw redirect(307, `/${DEFAULT_LOCALE}${url.pathname}${url.search}`);
	}
	return {
		lang: params.lang,
		m: getMessages(params.lang),
		meta: localeMeta(params.lang)
	};
};
