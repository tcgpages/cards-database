import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ドククラゲ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "８０本の 触手が 自由に 動く。 刺されると 毒に 侵され 鋭い 痛みが 走る。" },
	stage: "Stage1",
	evolveFrom: { ja: "メノクラゲ" },

	attacks: [
		{
			name: { ja: "おどるしょくしゅ" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとこんらんにする。" },
		},
		{
			name: { ja: "からめてすいとる" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563796,
				tcgplayer: 603795,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563796,
				tcgplayer: 603795,
			},
		},
	],
	rarity: "Common",
	dexId: [73],
}

export default card
