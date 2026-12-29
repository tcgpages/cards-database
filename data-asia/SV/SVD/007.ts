import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "フクスロー",
		'zh-tw': "投羽梟"
	},

	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: {
		ja: "気配に とても敏感。 後ろに 立つ 相手を 気配で 察知して 鋭い 羽を 投げて 仕留める。",
		'zh-tw': "對周圍的動靜非常敏感，能夠察覺到站在身後的對手， 投擲鋒利的羽毛給予致命一擊。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "つきぬける",
			'zh-tw': "穿通"
		},

		effect: {
			ja: "相手のベンチポケモン1匹にも、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻備戰寶可夢也受到20點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 40,
		cost: ["Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "G",
	evolveFrom: { ja: "モクロー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721015,
				tcgplayer: 588888,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [723]
}

export default card