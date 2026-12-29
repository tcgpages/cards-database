import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "クラッシュハンマー" },
	illustrator: "Yoshinobu Saito",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、相手の場のポケモンについているエネルギーを、1個トラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564986,
				tcgplayer: 599324,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
