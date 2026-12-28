import { Card } from "../../../interfaces"
import Set from "../DPt-GBhi"

const card: Card = {
	set: Set,
	name: { ja: "イシツブテ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "じっとしていると いしころ にしか みえないので つい ふみつけると げんこつを ふりまわして おこる。" },
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "げんこつ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "きあいづき" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678467,
				tcgplayer: 608964,
			},
		},
	],
	rarity: "None",
	dexId: [74],
}

export default card
