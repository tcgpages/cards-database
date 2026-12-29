import { Card } from "../../../interfaces"
import Set from "../MEM"

const card: Card = {
	set: Set,
	name: { ja: "ふうせん" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンは、にげるためのエネルギーが2個ぶん少なくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709293 },
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
