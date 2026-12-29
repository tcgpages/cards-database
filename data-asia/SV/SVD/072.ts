import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ヘルガーex",
		'zh-tw': "黑魯加ex"
	},

	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 270,
	types: ["Darkness"],
	stage: "Stage1",
	suffix: "EX",

	attacks: [{
		name: {
			ja: "イビルクロー",
			'zh-tw': "邪惡爪"
		},

		effect: {
			ja: "次の相手の番、このワザを受けたたねポケモンは、ワザが使えない。",
			'zh-tw': "在下個對手的回合，受到這個招式的【基礎】寶可夢，無法使用招式。"
		},

		damage: 90,
		cost: ["Darkness", "Darkness"]
	}, {
		name: {
			ja: "ハウンドファング",
			'zh-tw': "追獵獠牙"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。",
			'zh-tw': "這隻寶可夢也受到30點傷害。"
		},

		damage: 220,
		cost: ["Darkness", "Darkness", "Darkness"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "デルビル" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 721128 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [229]
}

export default card