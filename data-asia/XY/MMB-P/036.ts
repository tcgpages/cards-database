import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "ちからのハチマキ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792470,
				tcgplayer: 606392,
			},
		},
	],
	rarity: "None",
}

export default card
