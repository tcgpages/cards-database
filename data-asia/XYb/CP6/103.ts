import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ロケット団参上!" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ、自分のサイドをすべてオモテにする。（対戦が終わるまで、そのサイドはオモテのまま。）" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562559,
				tcgplayer: 606111,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
