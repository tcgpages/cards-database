import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ビリリダマ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",
	level: 28,

	attacks: [
		{
			name: { ja: "いやなおと" },
			cost: [],
			effect: { ja: "次の自分の番の終わりまで、このワザを受けた相手が受けるワザのダメージは、すべて「+20」される。" },
		},
		{
			name: { ja: "ダブルスピン" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690586,
				tcgplayer: 608233,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690586,
				tcgplayer: 608233,
			},
		},
	],
	rarity: "Common",
	dexId: [100],
}

export default card
