import { Card } from "../../../interfaces"
import Set from "../DPt-GBna"

const card: Card = {
	set: Set,
	name: { ja: "パチリス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "たまった でんきを わけあたえようと ほほぶくろを こすりあわせる パチリスを みかけることも ある。" },
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "しっぽでたたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "パチッ" },
			damage: "10+",
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678451,
				tcgplayer: 608999,
			},
		},
	],
	rarity: "None",
	dexId: [417],
}

export default card
