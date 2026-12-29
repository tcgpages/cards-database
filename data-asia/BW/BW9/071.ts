import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "アイリス" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "この番、自分のポケモンが使うワザの、バトルポケモンへのダメージは、相手がすでにとったサイド1枚につき「+10」される。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567583,
				tcgplayer: 602738,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567583,
				tcgplayer: 602738,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
