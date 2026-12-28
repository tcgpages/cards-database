import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "あばれる君" },
	illustrator: "HYOGONOSUKE",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "ギャグを言って相手が笑ったなら、自分の山札を3枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598397,
				cardmarket: 470159,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
}

export default card
