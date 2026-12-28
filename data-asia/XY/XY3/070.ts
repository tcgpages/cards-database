import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ビブラーバ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "２枚の 羽を 高速で 振動させて 出す 超音波は 激しい 頭痛を ひきおこす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナックラー" },

	attacks: [
		{
			name: { ja: "エネチャージ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から基本エネルギーを2枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "しんどう" },
			damage: 30,
			cost: ["Grass", "Fighting"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564125,
				tcgplayer: 603539,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564125 },
		},
	],
	rarity: "Common",
	dexId: [329],
}

export default card
