import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "テッポウオ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "口から 吹きだす 水流は １００メートル先で 動く 獲物に だって 命中する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "バブルこうせん" },
			damage: 20,
			cost: ["Water", "Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567526,
				tcgplayer: 602763,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567526,
				tcgplayer: 602763,
			},
		},
	],
	rarity: "Common",
	dexId: [223],
}

export default card
