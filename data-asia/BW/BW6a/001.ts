import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ナゾノクサ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "昼間は 根っこの 足を 地面に 埋めて 動かないことが 多い。 夜 歩き回って タネを まく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すいとる" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
		{
			name: { ja: "ようかいえき" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568537,
				tcgplayer: 601564,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568537,
				tcgplayer: 601564,
			},
		},
	],
	rarity: "Common",
	dexId: [43],
}

export default card
