import { Card } from "../../../interfaces"
import Set from "../MP1"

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
			thirdParty: { tcgplayer: 677294 },
		},
	],
	regulationMark: "J",
	rarity: "None",
}

export default card
