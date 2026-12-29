import { Card } from "../../../interfaces"
import Set from "../BGS"

const card: Card = {
	set: Set,
	name: { ja: "アチャモ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],

	description: { ja: "体内で 炎が 燃えているので 抱きしめると とても 温かい。 １０００度の 火の玉を 飛ばす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とつげき" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604900,
				cardmarket: 569310,
			},
		},
	],
	rarity: "None",
	dexId: [255],
}

export default card
