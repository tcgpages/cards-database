import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "タツベイ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ほのおでこがす" },
			damage: 20,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をやけどにする。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676218,
				tcgplayer: 607652,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676218,
				tcgplayer: 607652,
			},
		},
	],
	rarity: "Common",
	dexId: [371],
}

export default card
