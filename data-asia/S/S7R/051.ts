import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "タルップル",
		'zh-tw': "豐蜜龍"
	},

	illustrator: "Yuya Oka",
	category: "Pokemon",
	hp: 90,
	types: ["Dragon"],

	description: {
		ja: "甘い 蜜で 体が おおわれ 背中の 皮は とくに 甘く 昔は 子どもの おやつだった。",
		'zh-tw': "身體被甜甜的蜜汁包裹，背部的皮尤其甘甜，過去曾經是小孩的零食。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "べっとりねんえき",
			'zh-tw': "緊貼黏液"
		},

		effect: {
			ja: "相手の場のポケモンについている特殊エネルギーの枚数×70ダメージ。",
			'zh-tw': "造成對手的場上寶可夢身上附加的特殊能量卡的張數×70點傷害。"
		},

		damage: "70×",
		cost: ["Colorless"]
	}, {
		name: {
			ja: "とうしのタックル",
			'zh-tw': "鬥志衝撞"
		},

		effect: {
			ja: "相手のバトルポケモンが「ポケモンV」なら、80ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢為「寶可夢【V】」，則增加80點傷害。"
		},

		damage: "80+",
		cost: ["Grass", "Fire"]
	}],

	retreat: 3,
	regulationMark: "E",
	evolveFrom: { ja: "カジッチュ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 569463 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [842]
}

export default card