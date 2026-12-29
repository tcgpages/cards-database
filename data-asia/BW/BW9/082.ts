import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "アイリス" },
	illustrator: "Kagemaru Himeno",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "この番、自分のポケモンが使うワザの、バトルポケモンへのダメージは、相手がすでにとったサイド1枚につき「+10」される。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 567594 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 567594 },
		},
	],
	rarity: "Ultra Rare",
}

export default card
