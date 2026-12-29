import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,
	name: { ja: "カリンの信念" },
	illustrator: "Hideki Ishikawa",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "この番、自分の「いちげき」のポケモンが使うワザの、相手のバトルポケモンへのダメージは、相手がすでにとったサイド1枚につき「+20」される。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570446 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
}

export default card
