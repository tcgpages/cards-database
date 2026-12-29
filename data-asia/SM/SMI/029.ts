import { Card } from "../../../interfaces"
import Set from "../SMI"

const card: Card = {
	set: Set,
	name: { ja: "こだわりメット" },
	illustrator: "Eske Yoshinob",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、相手の「ポケモンGX・EX」から受けるワザのダメージは「-30」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564869,
				tcgplayer: 596699,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
