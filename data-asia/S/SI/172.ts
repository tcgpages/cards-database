import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "エーフィV",
		'zh-tw': "太陽伊布V"
	},

	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [{
		name: {
			ja: "しねんのだんがん",
			'zh-tw': "意念槍彈"
		},

		effect: {
			ja: "相手の「ポケモンV」1匹に、60ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻「寶可夢【V】」受到60點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Psychic"]
	}, {
		name: {
			ja: "ちょうねんりき",
			'zh-tw': "超念力"
		},

		damage: 120,
		cost: ["Psychic", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587882,
				tcgplayer: 595731,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [196]
}

export default card