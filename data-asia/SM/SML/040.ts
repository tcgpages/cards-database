import { Card } from "../../../interfaces"
import Set from "../SML"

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
				cardmarket: 564734,
				tcgplayer: 596472,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
