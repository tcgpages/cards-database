import { Card } from "../../../interfaces"
import Set from "../XYG"

const card: Card = {
	set: Set,
	name: { ja: "リオル" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "体から 発する 波動は 怖いとき 悲しいときに 強まり ピンチを 仲間に 伝える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スマッシュパンチ" },
			damage: 30,
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562926,
				tcgplayer: 605402,
			},
		},
	],
	rarity: "None",
	dexId: [447],
}

export default card
