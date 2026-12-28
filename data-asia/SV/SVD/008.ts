import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "ジュナイパーex",
		'zh-tw': "狙射樹梟ex"
	},

	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 320,
	types: ["Grass"],
	stage: "Stage2",
	suffix: "EX",

	abilities: [{
		type: "Ability",

		name: {
			ja: "じゅうおうむじん",
			'zh-tw': "無拘無束"
		},

		effect: {
			ja: "自分の番に1回使える。ベンチにいるこのポケモンを、バトルポケモンと入れ替える。または、バトル場にいるこのポケモンを、ベンチポケモンと入れ替える。",
			'zh-tw': "在自己的回合時可使用1次。將在備戰區的這隻寶可夢與戰鬥寶可夢互換。或者將在戰鬥場的這隻寶可夢與備戰寶可夢互換。"
		}
	}],

	attacks: [{
		name: {
			ja: "ハンティングアロー",
			'zh-tw': "狩獵箭"
		},

		effect: {
			ja: "相手のベンチポケモン1匹にも、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻備戰寶可夢也受到30點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 130,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "G",
	evolveFrom: { ja: "フクスロー" },
	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 721018 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [724]
}

export default card