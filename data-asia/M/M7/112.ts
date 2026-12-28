import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "コルニの本気" },
	illustrator: "GIDORA",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "この番、自分の「メガシンカex」が使うワザの、相手のバトルポケモンへのダメージは、相手がすでにとったサイド1枚につき「+20」される。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735497 },
		},
	],
	regulationMark: "J",
	rarity: "Special illustration rare",
}

export default card
