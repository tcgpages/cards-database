import { Card } from "../../../interfaces"
import Set from "../SMG"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンレンジャー" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーと、おたがいのポケモンにかかっているワザの効果は、すべてなくなる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565045 },
		},
	],
	rarity: "None",
}

export default card
