import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "カブルモ",
		'zh-tw': "蓋蓋蟲"
	},

	illustrator: "sowsow",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",

	attacks: [{
		name: {
			ja: "つつく",
			'zh-tw': "啄"
		},

		damage: 10,
		cost: ["Colorless"]
	}],

	weaknesses: [{
		type: "Fire",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "F",
	description: { ja: "電気エネルギーに 反応する 不思議な 体質。 チョボマキと ともに いると 進化する。" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587735,
				tcgplayer: 595550,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595551 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [588]
}

export default card