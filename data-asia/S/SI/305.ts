import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "シュバルゴ",
		'zh-tw': "騎士蝸牛"
	},

	illustrator: "Nurikabe",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],
	stage: "Stage1",

	abilities: [{
		type: "Ability",

		name: {
			ja: "きせきのよろい",
			'zh-tw': "奇跡鎧甲"
		},

		effect: {
			ja: "このポケモンが相手の「ポケモンV」から受けるワザのダメージは「-100」される。",
			'zh-tw': "這隻寶可夢受到對手的「寶可夢【V】」招式的傷害「-100」點。"
		}
	}],

	attacks: [{
		name: {
			ja: "ロングスピア",
			'zh-tw': "長槍"
		},

		effect: {
			ja: "相手のベンチポケモン1匹にも、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻備戰寶可夢也受到30點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 90,
		cost: ["Metal", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	resistances: [{
		type: "Grass",
		value: "-30"
	}],

	retreat: 2,
	regulationMark: "F",
	description: { ja: "チョボマキの 殻を 奪って 完全武装。 ガラル地方では 非常に 人気が 高い。" },
	evolveFrom: { ja: "カブルモ" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588015,
				tcgplayer: 595888,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595889 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [589]
}

export default card