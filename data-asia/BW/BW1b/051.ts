import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "プラスパワー" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "この番、自分のポケモンが使うワザの、バトルポケモンへのダメージは「+10」される。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569985,
				tcgplayer: 600873,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569985,
				tcgplayer: 600873,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
