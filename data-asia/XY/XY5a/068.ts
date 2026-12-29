import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "記憶のほこら" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの場の進化しているポケモンは、進化前に持っていたすべてのワザを使える。（ワザを使うためのエネルギーは必要。）" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563902,
				tcgplayer: 603702,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563902 },
		},
	],
	rarity: "Uncommon",
}

export default card
