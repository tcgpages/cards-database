import { Card } from "../../../interfaces"
import Set from "../SVEL"

const card: Card = {
	set: Set,

	name: {
		ja: "アチゲータ",
		'zh-tw': "炙燙鱷"
	},

	illustrator: "Pani Kobayashi",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: {
		ja: "炎エネルギーと 有り余る 生命力が 交じり 頭上に タマゴ型の 火玉が 現れた。",
		'zh-tw': "火之能量與過剩的生命力相互結合，使得牠頭上 出現了蛋狀的火球。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ひのたまローリング",
			'zh-tw': "火球回轉"
		},

		effect: {
			ja: "このポケモンについているエネルギーを1個選び、手札にもどす。",
			'zh-tw': "選擇1個這隻寶可夢身上附加的能量，放回手牌。"
		},

		damage: 90,
		cost: ["Fire", "Fire"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "G",
	evolveFrom: { ja: "ホゲータ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 734202,
				tcgplayer: 588983,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [910]
}

export default card