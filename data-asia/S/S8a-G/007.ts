import { Card } from "../../../interfaces"
import Set from "../S8a-G"

const card: Card = {
	set: Set,
	name: { ja: "きずぐすり" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のポケモンを1匹選び、HPを「30」回復する。" },

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 647446 },
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
