import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "にじいろのはな" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている「ポケモンGX」は、最大HPが「20」大きくなり、ベンチにいるかぎり、相手のワザのダメージを受けない。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598465,
				cardmarket: 471574,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
}

export default card
