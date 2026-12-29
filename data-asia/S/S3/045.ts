import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ビブラーバ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "２枚の ハネを 高速で 振動させて だす 超音波は 激しい 頭痛を ひきおこす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナックラー" },

	attacks: [
		{
			name: { ja: "サンドインパルス" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568751 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [329],
}

export default card
