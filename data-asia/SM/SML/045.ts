import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "イリマ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "おたがいのプレイヤーは、それぞれ手札をすべて山札にもどして切る。その後、おたがいのプレイヤーは、それぞれコインを1回投げ、オモテなら6枚、ウラなら3枚、山札を引く。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564739,
				tcgplayer: 596475,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
