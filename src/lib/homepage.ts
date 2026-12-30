import Parser from 'rss-parser';
import { SITE_DESCRIPTION } from '../consts';

export const TAGLINE = SITE_DESCRIPTION;
export const MOTTO = 'in omnia paratus';
export const ESSAYS_URL = 'https://essayswritten.substack.com';
export const RECIPES_URL = 'https://recipeswritten.substack.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/laurenebeckman_/';
export const X_URL = 'https://x.com/laurenebeckman';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/laurenebeckman/';

export type Post = {
	title: string;
	link: string;
	date: string;
	isoDate: string;
	snippet: string;
	image: string;
};

export type Photo = {
	url: string;
	img: string;
	caption: string;
};

const parser = new Parser();

function coverSrc(url?: string) {
	if (!url) return '';
	const params = 'w_1200,c_limit,f_auto,q_auto:good';
	if (url.includes('substackcdn.com/image/fetch/')) {
		return url.replace('/image/fetch/', `/image/fetch/${params}/`);
	}
	return `https://substackcdn.com/image/fetch/${params}/${encodeURIComponent(url)}`;
}

function posted(pubDate?: string) {
	if (!pubDate) return '';
	return new Date(pubDate).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
	});
}

function toPost(item: {
	title?: string;
	link?: string;
	pubDate?: string;
	isoDate?: string;
	contentSnippet?: string;
	description?: string;
	enclosure?: { url?: string };
}): Post | null {
	if (!item.title || !item.link) return null;
	return {
		title: item.title.trim(),
		link: item.link,
		date: posted(item.pubDate),
		isoDate: item.isoDate || item.pubDate || '',
		snippet: (item.contentSnippet || item.description || '').trim(),
		image: coverSrc(item.enclosure?.url),
	};
}

const fallbackEssays: Post[] = [
	{
		title: '(writing) as fast as i can: part v',
		link: 'https://essayswritten.substack.com/p/writing-as-fast-as-i-can-part-v',
		date: 'April 6, 2025',
		isoDate: '2025-04-06',
		snippet: '"in omnia paratus"',
		image: '',
	},
	{
		title: '(writing) as fast as i can: part iv',
		link: 'https://essayswritten.substack.com/p/writing-as-fast-as-i-can-part-iv',
		date: 'November 29, 2024',
		isoDate: '2024-11-29',
		snippet: '“i can go from zero to studying in less than 60 seconds!”',
		image: '',
	},
	{
		title: 'free',
		link: 'https://essayswritten.substack.com/p/free',
		date: 'November 19, 2024',
		isoDate: '2024-11-19',
		snippet: 'shedding the cocoon so i may become me',
		image: '',
	},
	{
		title: '(writing) as fast as i can: part iii',
		link: 'https://essayswritten.substack.com/p/writing-as-fast-as-i-can-part-iii',
		date: 'September 30, 2024',
		isoDate: '2024-09-30',
		snippet: '"and if eating cake is wrong, i don\'t want to be right."',
		image: '',
	},
];

const fallbackRecipes: Post[] = [
	{
		title: 'cheesy chicken + rice bake',
		link: 'https://recipeswritten.substack.com/p/cheesy-chicken-rice-bake',
		date: 'September 25, 2025',
		isoDate: '2025-09-25',
		snippet: 'quick prep + little cleaning = meals for a week',
		image: '',
	},
	{
		title: 'golfeados',
		link: 'https://recipeswritten.substack.com/p/golfeados',
		date: 'August 19, 2025',
		isoDate: '2025-08-19',
		snippet: '...aka Venezuelan sticky buns',
		image: '',
	},
	{
		title: 'strawberry banana orange julius',
		link: 'https://recipeswritten.substack.com/p/strawberry-banana-orange-julius',
		date: 'June 21, 2025',
		isoDate: '2025-06-21',
		snippet: 'with a healthy and homemade twist',
		image: '',
	},
	{
		title: 'crunchwrap supreme',
		link: 'https://recipeswritten.substack.com/p/crunchwrap-supreme',
		date: 'June 15, 2025',
		isoDate: '2025-06-15',
		snippet: 'but make it a copycat',
		image: '',
	},
];

export const photos: Photo[] = [
	{
		url: 'https://www.instagram.com/p/DXpQbRRiWKk/',
		img: '/images/ig1.jpg',
		caption: 'pictures taken: liii ▪︎ 02.25.2025',
	},
	{
		url: 'https://www.instagram.com/p/DXaA9bnCa9i/',
		img: '/images/ig2.jpg',
		caption: 'pictures taken: l ▪︎ 12.21.2019',
	},
	{
		url: 'https://www.instagram.com/p/DXUR8E1Dj8f/',
		img: '/images/ig3.jpg',
		caption: 'pictures taken: part xlix ▪︎ 11.03.2017',
	},
	{
		url: 'https://www.instagram.com/p/DXRzLM8jnGs/',
		img: '/images/ig4.jpg',
		caption: 'pictures taken: xlviii ▪︎ 08.15.2019',
	},
	{
		url: 'https://www.instagram.com/p/DXPqTgRjqcZ/',
		img: '/images/ig5.jpg',
		caption: 'pictures taken: xxxxvii ▪︎ 06.04.2020',
	},
	{
		url: 'https://www.instagram.com/p/DXPW2Tnjmgx/',
		img: '/images/ig6.jpg',
		caption: 'pictures taken: xxxvi ▪︎ 08.13.2019',
	},
	{
		url: 'https://www.instagram.com/p/DXKgO9ciQ6F/',
		img: '/images/ig7.jpg',
		caption: 'pictures taken: part xxxxv ▪︎ 03.11.2025',
	},
	{
		url: 'https://www.instagram.com/p/DXFY2CrCRb-/',
		img: '/images/ig8.jpg',
		caption: 'pictures taken: part xxxxii ▪︎ 05.25.2025',
	},
	{
		url: 'https://www.instagram.com/p/DXC4GQ3Ceg9/',
		img: '/images/ig9.jpg',
		caption: 'illinois vs. purdue ▪︎ circa fall 2022',
	},
	{
		url: 'https://www.instagram.com/p/DWx60YxjqtB/',
		img: '/images/ig10.jpg',
		caption: 'ribbit! ▪︎ 05.16.2017',
	},
	{
		url: 'https://www.instagram.com/p/DWolUC5DgWS/',
		img: '/images/ig11.jpg',
		caption: 'backseat pilot ▪︎ circa 2006',
	},
	{
		url: 'https://www.instagram.com/p/DWVAKqDCRZT/',
		img: '/images/ig12.jpg',
		caption: 'pictures taken: part xxii ▪︎ 06.15.2019',
	},
];

async function loadFeed(url: string, fallback: Post[]) {
	try {
		const feed = await parser.parseURL(url);
		const posts = feed.items.map(toPost).filter((post): post is Post => Boolean(post)).slice(0, 4);
		return posts.length ? posts : fallback;
	} catch {
		return fallback;
	}
}

export async function getHomepageContent() {
	const [essays, recipes] = await Promise.all([
		loadFeed('https://essayswritten.substack.com/feed', fallbackEssays),
		loadFeed('https://recipeswritten.substack.com/feed', fallbackRecipes),
	]);

	return { essays, recipes, photos };
}

export function lowercaseDate(isoDate: string, fallback: string) {
	if (!isoDate) return fallback.toLowerCase();
	const date = new Date(isoDate);
	if (Number.isNaN(date.getTime())) return fallback.toLowerCase();
	return date
		.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
		.toLowerCase();
}

export function dottedDate(isoDate: string, fallback: string) {
	if (!isoDate) return fallback;
	const date = new Date(isoDate);
	if (Number.isNaN(date.getTime())) return fallback;
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');
	return `${month}.${day}.${date.getFullYear()}`;
}
