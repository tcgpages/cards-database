import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンレンジャー" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーと、おたがいのポケモンにかかっているワザの効果は、すべてなくなる。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562676,
				tcgplayer: 603239,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562676 },
		},
	],
	rarity: "Ultra Rare",
}

export default card
