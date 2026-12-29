import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "コイキング",
		'zh-tw': "鯉魚王"
	},

	illustrator: "N-DESIGN Inc.",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: {
		ja: "力も スピードも ほとんどダメ。 世界で 一番 弱くて 情けない ポケモンだ。",
		'zh-tw': "力量和速度都不太行。是世界上最弱最可憐的寶可夢。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ぴちぴちむれる",
			'zh-tw': "跳跳群聚"
		},

		effect: {
			ja: "自分の山札から「コイキング」を好きなだけ選び、相手に見せて、手札に加える。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇任意數量的「鯉魚王」卡，在給對手看過後加入手牌。並且重洗牌庫。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "いかりのおびれ",
			'zh-tw': "怒之尾鰭"
		},

		effect: {
			ja: "自分のトラッシュにある「コイキング」と「ギャラドス」の枚数×30ダメージ追加。",
			'zh-tw': "增加自己的棄牌區的「鯉魚王」與「暴鯉龍」的張數×30點傷害。"
		},

		damage: "10+",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576700 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [129]
}

export default card