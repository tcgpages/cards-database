import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "クサイハナ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "よだれのように みえる あまいミツ。 とても ねばねば しており ふれると いつまでも まとわりつく。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナゾノクサ" },

	attacks: [
		{
			name: { ja: "ミラクルパウダー" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、特殊状態の中から1つを選び、相手のバトルポケモンをその状態にする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668999,
				tcgplayer: 608796,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668999 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668999 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668999 },
		},
	],
	rarity: "Uncommon",
	dexId: [44],
}

export default card
