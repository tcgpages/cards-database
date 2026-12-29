import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "マグマッグ",
		'zh-tw': "熔岩蟲"
	},

	illustrator: "otumami",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひだね",
			'zh-tw': "火種"
		},

		damage: 10,
		cost: ["Fire"]
	}, {
		name: {
			ja: "ほのお",
			'zh-tw': "火焰"
		},

		damage: 20,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 3,
	regulationMark: "E",
	description: { ja: "溶岩で できた 体を 持つ。 絶えず 動いていないと 体が 冷えて 固まってしまうのだ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587763,
				tcgplayer: 595581,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595582 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [218]
}

export default card