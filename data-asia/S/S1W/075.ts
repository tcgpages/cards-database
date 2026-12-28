import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ふうせん" },
	illustrator: "Yoshinobu Saito",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンは、にげるためのエネルギーが2個ぶん少なくなる。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568588 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
}

export default card
