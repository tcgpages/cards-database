import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ヒュウ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "おたがいのプレイヤーは、それぞれ、自分の手札を5枚にする。（多いなら手札をトラッシュし、少ないなら山札を引く。5枚にするのは相手から。）" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568754,
				tcgplayer: 601598,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568754 },
		},
	],
	rarity: "Uncommon",
}

export default card
