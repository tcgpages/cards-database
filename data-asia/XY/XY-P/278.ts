import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ロケット団参上!" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ、自分のサイドをすべてオモテにする。（対戦が終わるまで、そのサイドはオモテのまま。）" },

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602182,
				cardmarket: 552554,
			},
		},
	],
	rarity: "Promo",
}

export default card
