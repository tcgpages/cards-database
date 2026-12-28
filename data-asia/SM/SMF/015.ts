import { Card } from "../../../interfaces"
import Set from "../SMF"

const card: Card = {
	set: Set,
	name: { ja: "闘魂のまわし" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているたねポケモンの最大HPは「40」大きくなり、そのポケモンが使うワザの、相手のバトルポケモンへのダメージは「+10」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565066 },
		},
	],
	rarity: "None",
}

export default card
