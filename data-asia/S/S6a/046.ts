import { Card } from "../../../interfaces"
import Set from "../S6a"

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

	description: {
		ja: "なめられないように いつも 相手を 睨みつけているが 気が 緩むと つい 笑い顔に なってしまう。",
		'zh-tw': "為了不被小看而一直瞪著對手，然而繃緊的神經一旦稍有放鬆，牠就會在無意中露出笑臉。"
	},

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
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570509 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [674]
}

export default card