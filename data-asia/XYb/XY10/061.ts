import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ドゴーム" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "大声の 衝撃波で トラックを ひっくりかえしてしまう。 足を 踏みならして パワーアップ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴニョニョ" },

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ふみつけ" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563003,
				tcgplayer: 602945,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563003 },
		},
	],
	rarity: "Common",
	dexId: [294],
}

export default card
