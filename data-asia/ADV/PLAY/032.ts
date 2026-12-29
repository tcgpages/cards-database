import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチex" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ゆめみ" },
			cost: ["Metal"],
		},
		{
			name: { ja: "はめつのねがい" },
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613925,
				cardmarket: 570959,
			},
		},
	],
	rarity: "Promo",
	dexId: [385],
}

export default card
