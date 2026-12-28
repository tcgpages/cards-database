import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "げんきのハチマキ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが使うワザの、相手のバトルポケモンへのダメージは「＋10」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568507 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
