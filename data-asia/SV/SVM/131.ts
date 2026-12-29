import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "クラッシュハンマー" },
	illustrator: "Ayaka Yoshida",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、相手の場のポケモンについているエネルギーを1個選び、トラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801374,
				tcgplayer: 630285,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
