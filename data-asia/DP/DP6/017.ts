import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドス" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "コイキング" },
	level: 52,

	attacks: [
		{
			name: { ja: "テールリベンジ" },
			cost: [],
			effect: { ja: "自分のトラッシュの「コイキング」の数×30ダメージ。" },
		},
		{
			name: { ja: "あばれまくる" },
			damage: 40,
			cost: ["Water", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数ぶんのカードを、相手の山札の上からトラッシュ。" },
		},
		{
			name: { ja: "ドラゴンビート" },
			damage: 100,
			cost: ["Water", "Water", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のポケモン全員から、エネルギーをそれぞれ1個ずつトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690576,
				tcgplayer: 608161,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690576,
				tcgplayer: 608161,
			},
		},
	],
	rarity: "Rare",
	dexId: [130],
}

export default card
