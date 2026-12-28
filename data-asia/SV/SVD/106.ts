import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "イッカネズミ",
		'zh-tw': "一家鼠"
	},

	illustrator: "KIYOTAKA OSHIYAMA",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: {
		ja: "大きな ２匹が 子どもたちを 守りながら 戦う。 強い 相手には 全員で 立ち向かう。",
		'zh-tw': "身型大的２隻會在戰鬥的同時保護著孩子。對抗實力 強大的對手時會集體出陣。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ビンタ",
			'zh-tw': "巴掌"
		},

		damage: 40,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "ファミリーアタック",
			'zh-tw': "家族攻擊"
		},

		effect: {
			ja: "自分の場の「イッカネズミ」の数×70ダメージ。",
			'zh-tw': "造成自己的場上的「一家鼠」的數量×70點傷害。"
		},

		damage: "70×",
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	evolveFrom: { ja: "ワッカネズミ" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 721164 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [925]
}

export default card