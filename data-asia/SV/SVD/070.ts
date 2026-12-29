import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "パルデア ドオー",
		'zh-tw': "帕底亞 土王"
	},

	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Darkness"],

	description: {
		ja: "敵に 襲われると 太い 棘を 胴体から 突き出して 反撃。 身を切る 覚悟の 危険な 技。",
		'zh-tw': "一旦遭到敵人襲擊，就會從胴體伸出粗壯的刺來反擊。 是需有覺悟承受劇痛的危險招式。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ポイズンサークル",
			'zh-tw': "毒陣"
		},

		effect: {
			ja: "相手のバトルポケモンをどくにする。次の相手の番、このワザを受けたポケモンは、にげられない。",
			'zh-tw': "將對手的戰鬥寶可夢【中毒】。在下個對手的回合，受到這個招式的寶可夢無法撤退。"
		},

		damage: 20,
		cost: ["Darkness"]
	}, {
		name: {
			ja: "どろんこハンマー",
			'zh-tw': "泥水之錘"
		},

		effect: {
			ja: "相手の山札を上から1枚トラッシュする。",
			'zh-tw': "將對手的牌庫上方1張卡丟棄。"
		},

		damage: 100,
		cost: ["Darkness", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "G",
	evolveFrom: { ja: "パルデア ウパー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721122,
				tcgplayer: 588932,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [980]
}

export default card