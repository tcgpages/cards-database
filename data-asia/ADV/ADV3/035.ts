import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "アサナン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "パンチ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ヨガのポーズ" },
			damage: "10+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のダメージカウンター×10ダメージを追加する。" },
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
				cardmarket: 784355,
				tcgplayer: 613014,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784355,
				tcgplayer: 613014,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [307],
}

export default card
