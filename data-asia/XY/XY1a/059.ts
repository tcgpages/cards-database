import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "フレア団のしたっぱ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564549,
				tcgplayer: 603137,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564549 },
		},
	],
	rarity: "Uncommon",
}

export default card
