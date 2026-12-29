import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ブースターVMAX",
		'zh-tw': "火伊布VMAX"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 320,
	types: ["Fire"],
	stage: "VMAX",

	attacks: [{
		name: {
			ja: "ダイバクレツ",
			'zh-tw': "極巨爆裂"
		},

		effect: {
			ja: "自分の山札を上から5枚トラッシュし、その中にあるエネルギーの枚数×100ダメージ。",
			'zh-tw': "將自己的牌庫上方5張卡丟棄，造成其中的能量卡的張數×100點傷害。"
		},

		damage: "100×",
		cost: ["Fire", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "ブースターV" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 587762 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [136]
}

export default card