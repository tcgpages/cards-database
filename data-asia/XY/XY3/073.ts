import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ベロリンガ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "長い 舌は ねばねばした だえきで べっとり。 どんなものでも くっついて とても 便利。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびかかる" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564128,
				tcgplayer: 603492,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564128 },
		},
	],
	rarity: "Common",
	dexId: [108],
}

export default card
