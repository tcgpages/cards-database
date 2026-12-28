import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "イマクニ？" },
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分のバトルポケモンをこんらんにする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563094,
				tcgplayer: 605222,
			},
		},
	],
	rarity: "None",
}

export default card
