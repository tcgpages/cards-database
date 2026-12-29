import { Card } from "../../../interfaces"
import Set from "../SJ"

const card: Card = {
	set: Set,

	name: {
		ja: "モルペコ",
		'zh-tw': "莫魯貝可"
	},

	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: {
		ja: "空腹ホルモンで 性質が 変化。 お腹が 満たされるまで 悪の 限りを つくす。",
		'zh-tw': "無論怎麼吃都會馬上肚子餓。十分珍愛自己用電烘烤過的 種子，隨時都帶在身上。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "エサひろい",
			'zh-tw': "撿飼料"
		},

		effect: {
			ja: "自分のトラッシュからグッズを1枚選び、相手に見せて、手札に加える。",
			'zh-tw': "從自己的棄牌區選擇1張物品卡，在給對手看過後加入手牌。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "はらぺこタックル",
			'zh-tw': "空腹衝撞"
		},

		effect: {
			ja: "自分の手札が1枚もないなら、90ダメージ追加。",
			'zh-tw': "若自己1張手牌都沒有，則增加90點傷害。"
		},

		damage: "20+",
		cost: ["Darkness"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 583223 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [877]
}

export default card