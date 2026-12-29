import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ポワルン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "てんきよほう" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "エクストラボール" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手がポケモンexなら、20ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784080,
				tcgplayer: 612557,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784080 },
		},
	],
	rarity: "Uncommon",
	dexId: [351],
}

export default card
