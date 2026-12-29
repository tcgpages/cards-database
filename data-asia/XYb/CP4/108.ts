import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "レッドカード" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手は相手自身の手札をすべて山札にもどし、山札を切る。その後、相手は山札を4枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562787,
				tcgplayer: 605605,
			},
		},
	],
	rarity: "None",
}

export default card
