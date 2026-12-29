import { Card } from "../../../interfaces"
import Set from "../SMN"

const card: Card = {
	set: Set,
	name: { ja: "エレキパワー" },
	illustrator: "Eske Yoshinob",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "この番、自分の雷ポケモンが使うワザの、相手のバトルポケモンへのダメージは「+30」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564748,
				tcgplayer: 596554,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
