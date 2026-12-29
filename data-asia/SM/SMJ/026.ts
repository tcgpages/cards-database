import { Card } from "../../../interfaces"
import Set from "../SMJ"

const card: Card = {
	set: Set,
	name: { ja: "こだわりハチマキ" },
	illustrator: "Eske Yoshinob",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが使うワザの、相手のバトル場のポケモンGX・EXへのダメージは「+30」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564831 },
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
