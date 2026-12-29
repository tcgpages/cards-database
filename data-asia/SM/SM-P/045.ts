import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ジャラコ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Dragon"],

	description: { ja: "ウロコを 叩き 気持ちを 伝える。 ジャラコの 棲む 高山では 金属音が 木霊する。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ぼうだん" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ドラゴンクロー" },
			damage: 30,
			cost: ["Lightning", "Fighting"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598122,
				cardmarket: 468594,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [782],
}

export default card
