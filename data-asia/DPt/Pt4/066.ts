import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "コラッタ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 30,
	types: ["Colorless"],
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "とびかかる" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676216,
				tcgplayer: 607714,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676216 },
		},
	],
	rarity: "Common",
	dexId: [19],
}

export default card
