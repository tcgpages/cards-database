import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "サカキの計画" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "このカードは、2つの効果から1つを選んで使う。\n◆自分の手札が5枚になるように、山札を引く。\n◆この番、自分のポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563441,
				tcgplayer: 604076,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563441 },
		},
	],
	rarity: "Uncommon",
}

export default card
