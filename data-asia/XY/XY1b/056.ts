import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "レッドカード" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手は相手自身の手札をすべて山札にもどし、山札を切る。その後、相手は山札を4枚引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564483,
				tcgplayer: 603184,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564483,
				tcgplayer: 603184,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
