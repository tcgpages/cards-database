import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "サンダー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エナジーシェア" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "スパークショット" },
			damage: 40,
			cost: ["Lightning", "Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613962,
				cardmarket: 571145,
			},
		},
	],
	rarity: "Promo",
	dexId: [145],
}

export default card
