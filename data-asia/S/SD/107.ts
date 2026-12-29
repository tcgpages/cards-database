import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "エール団のしたっぱ" },
	illustrator: "nagimiso",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手の場のポケモンについているエネルギーを1個選び、相手の手札にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482229,
				tcgplayer: 595014,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
