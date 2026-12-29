import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "グライガー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "てあしの まくで かぜに のって そらから おそいかかる せんぽう。 えものの かおを ねらう。" },
	stage: "Basic",
	level: 19,

	attacks: [
		{
			name: { ja: "ライトポイズン" },
			damage: 10,
			cost: [],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、相手をどくにする。" },
		},
		{
			name: { ja: "とびつく" },
			damage: "10+",
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698495,
				tcgplayer: 606900,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698495,
				tcgplayer: 606900,
			},
		},
	],
	rarity: "Common",
	dexId: [207],
}

export default card
