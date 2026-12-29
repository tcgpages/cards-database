import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "クリスタルエッジ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけている「ホワイトキュレムEX」が使うワザの、バトルポケモンへのダメージは「+50」される。" },

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568511,
				tcgplayer: 601643,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568511,
				tcgplayer: 601643,
			},
		},
	],
	rarity: "Rare",
}

export default card
