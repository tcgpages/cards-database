import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "オニスズメ",
		'zh-tw': "烈雀"
	},

	illustrator: "Sekio",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "つつく",
			'zh-tw': "啄"
		},

		damage: 20,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "羽が 短く 長い 距離を 飛べない。 せわしなく 動き まわって むしポケモンを ついばむ。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588038,
				tcgplayer: 595917,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595918 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [21]
}

export default card