import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ポニータ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "うまれて すぐは はしるのがへた。おやを おいかけるうちに どんどん はやく はしれるようになるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "うしろげり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ほのお" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668794,
				tcgplayer: 608386,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668794 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668794 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668794 },
		},
	],
	rarity: "Common",
	dexId: [77],
}

export default card
