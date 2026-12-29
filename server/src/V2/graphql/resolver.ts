import type { Card, SupportedLanguages } from '@tcgdex/sdk'
import { type Query, Sort } from '../../libs/QueryEngine/filter'
import { recordToQuery } from '../../libs/QueryEngine/parsers'
import { checkLanguage } from '../../util'
import { findCards } from '../Components/Card'
import { findOneSet, findSets, getAllSets } from '../Components/Set'
import { findSeries } from '../Components/Serie'

// TODO: make a better way to find the language
function getLang(e: any): SupportedLanguages {
	// get the locale directive
	const langArgument = e?.fieldNodes?.[0]?.directives?.[0]?.arguments?.[0]?.value

	if (!langArgument) {
		return 'en'
	}

	if (langArgument.kind === 'Variable') {
		return e.variableValues[langArgument.name.value]
	}
	return langArgument.value
}

const middleware = (fn: (lang: SupportedLanguages, query: Query<object>, id?: string, name?: string) => unknown) => (
	data: Record<string, any>,
	_: any,
	e: any
) => {
	// get the locale directive
	const lang = getLang(e)

	const filters = data.filters ?? data
	const query = recordToQuery(filters)

	// Deprecated code handling
	if (data.pagination) {
		query.$page = data.pagination.page ?? 1
		query.$limit = data.pagination.itemsPerPage ?? 100
	}


	if (data.sort) {
		query.$sort = {
			[data.sort.field]: data.sort.order === 'DESC' ? Sort.DESC : Sort.ASC
		}
	}

	if (!checkLanguage(lang)) {
		return undefined
	}

	// A client can still send the legacy id alongside a name filter.
	// Prefer an explicit filters.id, and never bypass the filtered result list.
	return fn(lang, query, filters.id ?? data.id, filters.name)
}

// A plain id filter also matches substrings. Keep other filters and explicit patterns
// intact, but prefer M6 over SM6 when both survive a single-result query.
function firstMatch<T extends { id: string }>(rows: T[], id?: string) {
	if (!id || rows.length < 2) return rows[0]
	const key = id.toLowerCase()
	return rows.find(row => row.id.toLowerCase() === key) ?? rows[0]
}

async function withParentSets(lang: SupportedLanguages, cards: Card[]) {
	if (!cards.length) return cards
	// The cached card has a brief set without serie. Join once per result list
	// and leave the shared card and its REST response unchanged.
	const parents = new Map((await getAllSets(lang)).map(set => [set.id, set]))
	return cards.map(card => ({ ...card, set: parents.get(card.set.id) ?? card.set }))
}

export default {
	// Cards Endpoints
	cards: middleware(async (lang, query) => {
		return withParentSets(lang, await findCards(lang, query))
	}),
	card: middleware(async (lang, query, id) => {
		const card = firstMatch(await findCards(lang, query), id)
		if (!card) return undefined
		return (await withParentSets(lang, [card]))[0]
	}),

	// Set Endpoints
	set: middleware(async (lang, query, id, name) => {
		if (id) return firstMatch(await findSets(lang, query), id)
		return findOneSet(lang, query, name)
	}),
	sets: middleware((lang, query) => {
		return findSets(lang, query)
	}),

	// Serie Endpoints
	serie: middleware(async (lang, query, id) => {
		return firstMatch(await findSeries(lang, query), id)
	}),
	series: middleware((lang, query) => {
		return findSeries(lang, query)
	}),

};
