import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "次元の谷" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの場の超ポケモンが使うワザに必要なエネルギーは、それぞれ無エネルギー1個ぶん少なくなる。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564045,
				tcgplayer: 603558,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564045 },
		},
	],
	rarity: "Uncommon",
}

export default card
