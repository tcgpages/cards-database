import { Card } from "../../../interfaces"
import Set from "../PPP"

const card: Card = {
	set: Set,
	name: { ja: "ナエトル" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",
	level: "9",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613885,
				cardmarket: 566512,
			},
		},
	],
	rarity: "Promo",
	dexId: [387],
}

export default card
