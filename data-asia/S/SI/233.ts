import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ヤンチャム",
		'zh-tw': "頑皮熊貓"
	},

	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ワルそだち",
			'zh-tw': "惡養"
		},

		effect: {
			ja: "自分の山札から悪エネルギーを2枚まで選び、このポケモンにつける。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇最多2張【惡】能量卡，附於這隻寶可夢身上。並且重洗牌庫。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "けとばす",
			'zh-tw': "踢飛"
		},

		damage: 30,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "なめられないように いつも 相手を 睨みつけているが 気が 緩むと つい 笑い顔に なってしまう。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587943,
				tcgplayer: 595800,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [674]
}

export default card