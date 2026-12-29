import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "メタルソーサー" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから鋼エネルギーを1枚選び、ベンチの鋼ポケモンにつける。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568469 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
