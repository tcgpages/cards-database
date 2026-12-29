import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "フリーザー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エナジーシェア" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "パラフリーズ" },
			damage: "30+",
			cost: ["Water", "Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613961,
				cardmarket: 571144,
			},
		},
	],
	rarity: "Promo",
	dexId: [144],
}

export default card
