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
			type: "holo",
			thirdParty: { tcgplayer: 568470 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
}

export default card
