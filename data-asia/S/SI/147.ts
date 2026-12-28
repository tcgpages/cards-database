import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "エリキテル",
		'zh-tw': "傘電蜥"
	},

	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "かじる",
			'zh-tw': "咬"
		},

		damage: 10,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "エレキボール",
			'zh-tw': "電球"
		},

		damage: 20,
		cost: ["Lightning", "Colorless"]
	}],

	weaknesses: [{
		type: "Fighting",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "太陽発電の 仕組みを もつ。 発電を じゃま されると ストレスで 弱ってしまう。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587857,
				tcgplayer: 595698,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595699 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [694]
}

export default card