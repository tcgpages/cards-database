import { Card } from "../../../interfaces"
import Set from "../20th"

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
			thirdParty: {
				cardmarket: 563100,
				tcgplayer: 605263,
			},
		},
	],
	rarity: "None",
}

export default card
