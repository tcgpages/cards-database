import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ランターン",
		'zh-tw': "電燈怪"
	},

	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "めくらましビーム",
			'zh-tw': "障眼光束"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。",
			'zh-tw': "在下個對手的回合，當受到這個招式的寶可夢使用招式時，對手擲1次硬幣。若為反面，則那個招式失敗。"
		},

		damage: 40,
		cost: ["Lightning", "Colorless"]
	}, {
		name: {
			ja: "エレキボール",
			'zh-tw': "電球"
		},

		damage: 120,
		cost: ["Lightning", "Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "強い 光を 放ち 獲物の 目を 眩ませる。 隙が できたら 電撃を おみまいする。" },
	evolveFrom: { ja: "チョンチー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587842,
				tcgplayer: 595679,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [171]
}

export default card