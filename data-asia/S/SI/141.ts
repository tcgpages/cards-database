import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ルクシオ",
		'zh-tw': "勒克貓"
	},

	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: {
		ja: "鋭い ツメの 先には 強い 電気が 流れており ほんの少し かするだけで 相手を気絶させる。",
		'zh-tw': "在銳利的爪子尖端有強烈的 電流流過，只要稍微擦到， 就能讓對手暈厥。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ジャンプキック",
			'zh-tw': "跳踢"
		},

		effect: {
			ja: "相手のポケモン1匹に、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻寶可夢受到30點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Lightning"]
	}, {
		name: {
			ja: "ヘッドボルト",
			'zh-tw': "伏特頭擊"
		},

		damage: 50,
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "コリンク" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587851,
				tcgplayer: 595690,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [404]
}

export default card