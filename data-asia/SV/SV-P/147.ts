import { Card } from "../../../interfaces"
import Set from "../SV-P"

const card: Card = {
	set: Set,
	name: { ja: "マツバの確信" },
	illustrator: "GIDORA",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分の手札を1枚トラッシュしなければ使えない。\n相手のベンチポケモンの数ぶん、自分の山札を引く。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 587890,
				cardmarket: 766670,
			},
		},
	],
	regulationMark: "H",
	rarity: "Promo",
}

export default card
