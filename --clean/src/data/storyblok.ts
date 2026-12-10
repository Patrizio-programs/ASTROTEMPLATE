import StoryblokClient from 'storyblok-js-client';
import fallbackNav from './nav.json';
import fallbackSettings from './settings.json';

const token = import.meta.env.STORYBLOK_ACCESS_TOKEN as string | undefined;
const region = (import.meta.env.STORYBLOK_REGION as 'eu' | 'us' | 'ap' | 'ca' | 'cn') || 'eu';
const client = token
	? new StoryblokClient({
			accessToken: token,
			region,
		})
	: null;

async function getStory(slug: string) {
	if (!client || token?.startsWith('replace-with')) return null;

	try {
		const response = await client.get(`cdn/stories/${slug}`, {
			version: 'published',
		});
		return response.data.story;
	} catch {
		return null;
	}
}

export async function getSiteSettings() {
	const story = await getStory('site-settings');
	return story?.content || fallbackSettings;
}

export async function getNavLinks() {
	const story = await getStory('navigation');
	const links = story?.content?.links;
	return Array.isArray(links) && links.length ? links : fallbackNav.links;
}
