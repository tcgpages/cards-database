import { Card } from "../../../interfaces"
import Set from "../SMG"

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
			thirdParty: { cardmarket: 565049 },
		},
	],
	rarity: "None",
}

export default card
