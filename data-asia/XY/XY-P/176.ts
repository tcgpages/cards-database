import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツー" },
	illustrator: "match",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "ミュウの 遺伝子を 組み替えて 生み出された。ポケモンで 一番 凶暴な 心を 持つという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねんりき" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "しねんのやいば" },
			damage: 100,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「しねんのやいば」が使えない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602080,
				cardmarket: 553588,
			},
		},
	],
	rarity: "Promo",
	dexId: [150],
}

export default card
