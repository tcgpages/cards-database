import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "おはなのかんむり" },
	illustrator: "Aya Kusube",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "相手の番の終わりに、このカードをつけているたねポケモンのHPを「20」回復する。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563146,
				tcgplayer: 605465,
			},
		},
	],
	rarity: "Common",
}

export default card
