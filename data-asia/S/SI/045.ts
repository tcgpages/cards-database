import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ザルードV",
		'zh-tw': "薩戮德V"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "とびうつる",
			'zh-tw': "飛躍"
		},

		effect: {
			ja: "相手のベンチポケモン1匹にも、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻備戰寶可夢也受到30點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		damage: 30,
		cost: ["Grass"]
	}, {
		name: {
			ja: "ジャングルレイジ",
			'zh-tw': "叢林激怒"
		},

		effect: {
			ja: "相手のバトルポケモンが「ポケモンV」なら、120ダメージ追加。",
			'zh-tw': "若對手的戰鬥寶可夢為「寶可夢【V】」，則增加120點傷害。"
		},

		damage: "120+",
		cost: ["Grass", "Grass", "Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587755,
				tcgplayer: 595571,
			},
			languages: ["ja"],
		},
		{
			type: "holo",
			foil: "mirror",
			thirdParty: { tcgplayer: 595571 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [893]
}

export default card