import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "スター団のしたっぱ" },
	illustrator: "nagimiso",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、相手の山札の上にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801398,
				tcgplayer: 630309,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
