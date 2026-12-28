import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "キバゴ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 50,
	types: ["Dragon"],

	description: { ja: "キバで 樹木に 傷を つけて 縄張りの 目印にする。 キバは 折れても すぐに 生える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびかかる" },
			damage: 30,
			cost: ["Fighting", "Metal"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569200,
				tcgplayer: 602834,
			},
		},
	],
	rarity: "None",
	dexId: [610],
}

export default card
