import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "モンスターボール" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分の山札からポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801381,
				tcgplayer: 630292,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
