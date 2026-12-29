import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "モンスターボール" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、自分の山札にあるポケモンを1枚、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 561366,
				tcgplayer: 598653,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
