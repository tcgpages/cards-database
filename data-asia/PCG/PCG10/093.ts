import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "バトルフロンティア" },
	illustrator: "Midori Harada",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの場の、無の「進化ポケモン」、悪の「進化ポケモン」、鋼の「進化ポケモン」全員のポケパワーは使うことができず、ポケボディーもはたらかない。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765768,
				tcgplayer: 609332,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765768 },
		},
	],
	rarity: "Uncommon",
}

export default card
