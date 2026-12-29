import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ポケモンカードジムメダル" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "ウラになっている自分のサイドを1枚選び、そのサイドのオモテを見て、もとにもどす。のぞむなら、そのサイドを、自分の山札の一番上のカードと入れ替えてよい。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
		},
	],
	rarity: "Promo",
}

export default card
