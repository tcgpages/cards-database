import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "フリージオ",
		'zh-tw': "幾何雪花"
	},

	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "エレメントチェーン",
			'zh-tw': "元素連鎖"
		},

		effect: {
			ja: "自分の山札を上から6枚見て、その中から基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。残りのカードは山札にもどして切る。",
			'zh-tw': "查看自己的牌庫上方6張卡，從其中選擇任意數量的基本能量卡，以任意方式附於自己的寶可夢身上。將剩餘卡放回牌庫並重洗。"
		},

		cost: ["Water"]
	}, {
		name: {
			ja: "スノーアイス",
			'zh-tw': "雪花冰"
		},

		damage: 30,
		cost: ["Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "氷の 結晶で できた 鎖を使い 獲物を 絡め取り マイナス１００度に 凍らせる。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587816,
				tcgplayer: 595645,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [615]
}

export default card