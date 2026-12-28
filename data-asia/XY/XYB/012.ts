import { Card } from "../../../interfaces"
import Set from "../XYB"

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
			thirdParty: {
				cardmarket: 563951,
				tcgplayer: 605115,
			},
		},
	],
	rarity: "None",
}

export default card
