import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "エネルギーつけかえ" },
	illustrator: "Wataru Kawahara",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンについている基本エネルギーを1個、自分の別のポケモンにつけ替える。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669977,
				tcgplayer: 608065,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669977 },
		},
	],
	rarity: "Uncommon",
}

export default card
