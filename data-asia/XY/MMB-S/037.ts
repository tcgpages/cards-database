import { Card } from "../../../interfaces"
import Set from "../MMB-S"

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
				cardmarket: 792371,
				tcgplayer: 606451,
			},
		},
	],
	rarity: "None",
}

export default card
