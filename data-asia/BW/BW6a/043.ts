import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ビブラーバ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "２枚の ハネを 高速で 振動させて だす 超音波は 激しい 頭痛を ひきおこす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナックラー" },

	attacks: [
		{
			name: { ja: "クイックターン" },
			damage: "20×",
			cost: ["Grass"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "サンドインパルス" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568703,
				tcgplayer: 601608,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568703,
				tcgplayer: 601608,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [329],
}

export default card
