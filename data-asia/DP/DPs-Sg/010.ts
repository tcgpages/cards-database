import { Card } from "../../../interfaces"
import Set from "../DPs-Sg"

const card: Card = {
	set: Set,
	name: { ja: "なんでもなおしW" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモン全員の特殊状態を、すべて回復させる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 690555 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690555,
				tcgplayer: 609092,
			},
		},
	],
	rarity: "None",
}

export default card
