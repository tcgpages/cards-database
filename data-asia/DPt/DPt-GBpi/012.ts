import { Card } from "../../../interfaces"
import Set from "../DPt-GBpi"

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
			thirdParty: { cardmarket: 678425 },
		},
	],
	rarity: "None",
}

export default card
