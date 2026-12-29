import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "タブンネ",
		'zh-tw': "差不多娃娃"
	},

	illustrator: "Tika Matsuno",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: {
		ja: "心優しい ポケモン。 触角を 押し当て 相手の 気持ちや 体調を 理解する。",
		'zh-tw': "心地善良的寶可夢。透過用觸角觸碰，就能了解 對方的情緒和身體狀況。"
	},

	stage: "Basic",

	attacks: [{
		name: {
			ja: "ともだちをさがす",
			'zh-tw': "尋找朋友"
		},

		effect: {
			ja: "自分の山札からポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。",
			'zh-tw': "從自己的牌庫選擇1張寶可夢卡，在給對手看過後加入手牌。並且重洗牌庫。"
		},

		cost: ["Colorless"]
	}, {
		name: {
			ja: "ビンタ",
			'zh-tw': "巴掌"
		},

		damage: 80,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721155,
				tcgplayer: 588936,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [531]
}

export default card