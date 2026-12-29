import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "サンダー" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "プラズマ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "いかずち" },
			damage: 60,
			cost: ["Lightning", "Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げ、「うら」なら、自分にダメージカウンターを2個のせる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613743,
				cardmarket: 571211,
			},
		},
	],
	rarity: "Promo",
	dexId: [145],
}

export default card
