import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "カスミのやる気" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "自分の手札を1枚選び、トラッシュする。その後、自分の山札を上から8枚見て、その中から好きなカードを1枚選び、手札に加える。残りのカードは山札にもどし、山札を切る。",
	},

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562555,
				tcgplayer: 606130,
			},
		},
	],
	rarity: "Ultra Rare",
}

export default card
