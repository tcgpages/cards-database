import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "ファイティングスタジアム" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Stadium",

	effect: { ja: "おたがいの闘ポケモンが使うワザの、相手のバトル場の「ポケモンEX」へのダメージは、「+20」される。" },

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562809,
				tcgplayer: 605627,
			},
		},
	],
	rarity: "None",
}

export default card
