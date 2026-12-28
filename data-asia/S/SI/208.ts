import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "マンキー",
		'zh-tw': "猴怪"
	},

	illustrator: "sowsow",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "ひっかく",
			'zh-tw': "抓"
		},

		damage: 10,
		cost: ["Fighting"]
	}],

	weaknesses: [{
		type: "Psychic",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "１匹が 怒りだすと まわりも 怒りだすので マンキーの 群れに 静寂が 訪れることは ない。" },
	variants: [
		{
			type: "reverse",
			thirdParty: {
				cardmarket: 587918,
				tcgplayer: 595772,
			},
			foil: "mirror",
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [56]
}

export default card