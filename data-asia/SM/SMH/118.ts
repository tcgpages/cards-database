import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ククイ博士" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。この番、自分のポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564996,
				tcgplayer: 599334,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
