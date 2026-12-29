import { Card } from "../../../interfaces"
import Set from "../DPt3-Sl"

const card: Card = {
	set: Set,
	name: { ja: "バクーダG" },
	illustrator: "Ryota Saito",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],
	stage: "Basic",
	level: 57,

	attacks: [
		{
			name: { ja: "やきこがす" },
			damage: 20,
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手をやけどにする。" },
		},
		{
			name: { ja: "だいちのちから" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージを、相手のベンチポケモン全員にも、それぞれ与える。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676456,
				tcgplayer: 608734,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676456,
				tcgplayer: 608734,
			},
		},
	],
	rarity: "None",
	dexId: [323],
	suffix: "SP",
}

export default card
