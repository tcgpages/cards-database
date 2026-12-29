import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ふうせん" },
	illustrator: "Yoshinobu Saito",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンは、にげるためのエネルギーが2個ぶん少なくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482219,
				tcgplayer: 595012,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
