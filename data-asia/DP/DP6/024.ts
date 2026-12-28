import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "ピカパンチ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "スピードボルト" },
			damage: 40,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "この番に、自分が「ピチュー」から進化していたなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690583 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690583,
				tcgplayer: 608197,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [25],
}

export default card
