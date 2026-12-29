import { Card } from "../../../interfaces"
import Set from "../DPt-GBna"

const card: Card = {
	set: Set,
	name: { ja: "ビッパ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "ビッパと コラッタの まえば どちらが のびるのが はやいのか くらべたところ ひきわけ だった。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "きまぐれタックル" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678452,
				tcgplayer: 608993,
			},
		},
	],
	rarity: "None",
	dexId: [399],
}

export default card
