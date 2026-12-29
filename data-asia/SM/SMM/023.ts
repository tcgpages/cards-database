import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "こだわりハチマキ" },
	illustrator: "Eske Yoshinob",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが使うワザの、相手のバトル場の「ポケモンGX・EX」へのダメージは「+30」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564686,
				tcgplayer: 596354,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
