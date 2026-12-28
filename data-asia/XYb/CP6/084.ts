import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "オーキド博士のヒント" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードを使ったら、自分の番は終わる。\n自分の手札が7枚になるように、山札を引く。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562540,
				tcgplayer: 606153,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
