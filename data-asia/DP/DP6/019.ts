import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ケイコウオ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "アクアライナー" },
			cost: [],
			effect: { ja: "相手のベンチポケモン1匹に、10ダメージ。" },
		},
		{
			name: { ja: "マウスポンプ" },
			damage: "10+",
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690578,
				tcgplayer: 608152,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690578,
				tcgplayer: 608152,
			},
		},
	],
	rarity: "Common",
	dexId: [456],
}

export default card
