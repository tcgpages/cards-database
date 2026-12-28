import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "からておうの稽古" },
	illustrator: "GOSSAN",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "この番、自分のポケモンが使うワザの、相手のバトル場の「ポケモンex」へのダメージは「+40」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801387,
				tcgplayer: 630298,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
