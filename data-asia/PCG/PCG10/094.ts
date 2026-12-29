import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "カゲツのスタジアム" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの場の悪ポケモン全員は、ねむり・マヒ・こんらんにならない。悪ポケモン全員の受けているねむり・マヒ・こんらんは、すべて回復する。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765769 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765769 },
		},
	],
	rarity: "Uncommon",
}

export default card
