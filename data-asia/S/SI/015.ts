import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "チェリンボ",
		'zh-tw': "櫻花寶"
	},

	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "このは",
			'zh-tw': "樹葉"
		},

		damage: 10,
		cost: ["Grass"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "体が 赤い チェリンボほど 栄養が 多く 玉の 味も 甘くて おいしいよ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587725,
				tcgplayer: 595540,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [420]
}

export default card