import { Card } from "../../../interfaces"
import Set from "../SB"

const card: Card = {
	set: Set,
	name: { ja: "エレキパワー" },
	illustrator: "Eske Yoshinob",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "この番、自分の雷ポケモンが使うワザの、相手のバトルポケモンへのダメージは「＋30」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 524905,
				tcgplayer: 596102,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
