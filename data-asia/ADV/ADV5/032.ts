import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "トドゼルガ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "トドグラー" },

	attacks: [
		{
			name: { ja: "ぜったいれいど" },
			damage: 50,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784030,
				tcgplayer: 612508,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784030 },
		},
	],
	rarity: "Holo Rare",
	dexId: [365],
}

export default card
