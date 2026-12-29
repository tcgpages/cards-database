import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "シビビール",
		'zh-tw': "麻麻鰻"
	},

	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: {
		ja: "食欲 旺盛な ポケモン。 獲物を 見つけると 襲いかかり 電気で しびれさせてから 食べる。",
		'zh-tw': "食慾旺盛的寶可夢。一發現獵物就會發動襲擊，用電流使其麻痺後大快朵頤。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ピッカリだま",
			'zh-tw': "光彈"
		},

		damage: 20,
		cost: ["Lightning"]
	}, {
		name: {
			ja: "かみなり",
			'zh-tw': "打雷"
		},

		effect: {
			ja: "このポケモンにも20ダメージ。",
			'zh-tw': "這隻寶可夢也受到20點傷害。"
		},

		damage: 80,
		cost: ["Lightning", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "シビシラス" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570496 },
			languages: ["ja"],
		},
	],
	rarity: "Common",
	dexId: [603]
}

export default card