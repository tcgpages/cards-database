import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ラムのみ" },
	illustrator: "Yoshinobu Saito",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "おたがいの番の終わりに、このカードをつけているポケモンが特殊状態なら、そのポケモンの特殊状態をすべて回復する。その後、このカードをトラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568571 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
