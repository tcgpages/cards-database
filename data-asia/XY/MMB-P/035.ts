import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "かたいおまもり" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、相手のポケモンから受けるワザのダメージは「-20」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792469,
				tcgplayer: 606400,
			},
		},
	],
	rarity: "None",
}

export default card
