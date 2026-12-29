import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "クセロシキ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいの場のポケモンについている「ポケモンのどうぐ」「特殊エネルギー」のうち1枚を選び、トラッシュする。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564043,
				tcgplayer: 603636,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564043 },
		},
	],
	rarity: "Uncommon",
}

export default card
