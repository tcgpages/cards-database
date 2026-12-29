import { Card } from "../../../interfaces"
import Set from "../WAK"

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
			thirdParty: { cardmarket: 567945 },
		},
	],
	rarity: "None",
}

export default card
