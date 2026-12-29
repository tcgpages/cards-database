import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "プクリン" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 100,
	types: ["Fairy"],

	description: { ja: "２匹 寄り添いあうと お互いの 毛皮が 気持ち良すぎて 離れられなく なってしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "プリン" },

	attacks: [
		{
			name: { ja: "エナジーコントロール" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から基本エネルギーを1枚選び、自分のポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "パンプロピン" },
			damage: 60,
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、ワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564470,
				tcgplayer: 603202,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564470,
				tcgplayer: 603202,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [40],
}

export default card
