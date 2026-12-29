import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ムーランド",
		'zh-tw': "長毛狗"
	},

	illustrator: "Keisin",
	category: "Pokemon",
	hp: 160,
	types: ["Colorless"],

	description: {
		ja: "立派なヒゲが 自慢の ポケモン。 その 長さで 仲間同士の 優劣が 決まると いう。",
		'zh-tw': "以氣派的鬍鬚為傲的寶可夢。據說在夥伴之間的階級地位 就取決於鬍鬚的長度。"
	},

	stage: "Stage2",

	attacks: [{
		name: {
			ja: "ガブガブパニック",
			'zh-tw': "咬咬恐慌"
		},

		effect: {
			ja: "相手のバトルポケモンのにげるためのエネルギーの数×50ダメージ。",
			'zh-tw': "造成對手的戰鬥寶可夢【撤退】所需的能量的數量×50點傷害。"
		},

		damage: "50×",
		cost: ["Colorless"]
	}, {
		name: {
			ja: "するどいキバ",
			'zh-tw': "銳利之牙"
		},

		damage: 140,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "G",
	evolveFrom: { ja: "ハーデリア" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721154,
				tcgplayer: 588916,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [508]
}

export default card