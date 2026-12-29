import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ポリゴン2",
		'zh-tw': "多邊獸Ⅱ"
	},

	illustrator: "Nagomi Nijo",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "トライアタック",
			'zh-tw': "三重攻擊"
		},

		effect: {
			ja: "コインを3回投げ、オモテの数×30ダメージ。",
			'zh-tw': "擲3次硬幣，造成正面出現的次數×30點傷害。"
		},

		damage: "30×",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "宇宙空間 でも 死なないが 無重力 では うまく 身動きを とることが できない。" },
	evolveFrom: { ja: "ポリゴン" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588049,
				tcgplayer: 595931,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [233]
}

export default card