import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ねじれたスプーン" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンは、相手のポケモンが使うワザの効果を受けない。(すでに受けている効果はなくならない。)" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563015,
				tcgplayer: 602957,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563015 },
		},
	],
	rarity: "Uncommon",
}

export default card
