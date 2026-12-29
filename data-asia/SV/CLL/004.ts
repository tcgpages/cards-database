import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "ポニータ" },
	illustrator: "Jiro Sasumo",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほのおのしっぽ" },
			damage: 20,
			cost: ["Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744595,
				tcgplayer: 591912,
			},
		},
	],
	rarity: "None",
	dexId: [77],
}

export default card
