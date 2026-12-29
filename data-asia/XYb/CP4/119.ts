import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "クセロシキ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいの場のポケモンについている「ポケモンのどうぐ」「特殊エネルギー」のうち1枚を選び、トラッシュする。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562798,
				tcgplayer: 605616,
			},
		},
	],
	rarity: "None",
}

export default card
