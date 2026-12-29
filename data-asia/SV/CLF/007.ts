import { Card } from "../../../interfaces"
import Set from "../CLF"

const card: Card = {
	set: Set,
	name: { ja: "カイロス" },
	illustrator: "DemizuPosuka",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "てんじょうなげ" },
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ハサミギロチン" },
			damage: 50,
			cost: ["Grass", "Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 743171,
				tcgplayer: 591949,
			},
		},
	],
	rarity: "None",
	dexId: [127],
}

export default card
