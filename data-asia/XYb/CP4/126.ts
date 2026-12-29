import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "フレア団のしたっぱ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562805,
				tcgplayer: 605623,
			},
		},
	],
	rarity: "None",
}

export default card
