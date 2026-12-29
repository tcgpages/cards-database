import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "オムナイト" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "古代の 化石から 復活。 殻の 中に ためた 空気で 水中を 浮き沈みしていた。" },
	stage: "RESTORED",
	evolveFrom: { ja: "かいの化石 オムナイト" },

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 30,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562957,
				tcgplayer: 602899,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562957 },
		},
	],
	rarity: "Common",
	dexId: [138],
}

export default card
