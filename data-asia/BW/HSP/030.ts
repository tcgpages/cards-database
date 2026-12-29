import { Card } from "../../../interfaces"
import Set from "../HSP"

const card: Card = {
	set: Set,
	name: { ja: "きずぐすり" },
	illustrator: "Ayaka Yoshida",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモン1匹のHPを「30」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 875549 },
		},
	],
	rarity: "None",
}

export default card
