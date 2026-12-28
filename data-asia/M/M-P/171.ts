import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "ハルジオ" },
	illustrator: "SENZAKI MAKOTO",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "コインを1回投げる。オモテなら「150」、ウラなら「30」、自分のバトルポケモンのHPを回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735442 },
		},
	],
	regulationMark: "J",
	rarity: "Promo",
}

export default card
