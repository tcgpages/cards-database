import { Card } from "../../../interfaces"
import Set from "../SVEL"

const card: Card = {
	set: Set,

	name: {
		ja: "ボルケニオン",
		'zh-tw': "波爾凱尼恩"
	},

	illustrator: "Nisota Niso",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: {
		ja: "背中の アームから  体内の 水蒸気を 噴射する。  山 ひとつ 吹き飛ばす 威力。",
		'zh-tw': "從背上的手臂噴出體內的水蒸氣。 有著將整座山轟飛的威力。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "デュアルターボ",
			'zh-tw': "二重渦輪"
		},

		effect: {
			ja: "自分のベンチポケモンを2匹まで選び、トラッシュから「基本炎エネルギー」を1枚ずつつける。",
			'zh-tw': "選擇最多2隻自己的備戰寶可夢，從棄牌區附給那些寶可夢各1張「基本【火】能量」卡。"
		},

		damage: 20,
		cost: ["Fire"]
	}, {
		name: {
			ja: "ヘビーインパクト",
			'zh-tw': "重磅衝擊"
		},

		damage: 120,
		cost: ["Fire", "Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 734199,
				tcgplayer: 588981,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [721]
}

export default card