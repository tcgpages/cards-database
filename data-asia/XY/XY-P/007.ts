import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "なんでもなおし" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のバトルポケモンの特殊状態を、すべて回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601912,
				cardmarket: 552529,
			},
		},
	],
	rarity: "Promo",
}

export default card
