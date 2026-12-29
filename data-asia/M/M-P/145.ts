import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "リーリエの決心" },
	illustrator: "Atsushi Furusawa",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどして切る。その後、山札を6枚引く。自分のサイドの残り枚数が6枚なら、引く枚数は8枚になる。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 734559 },
		},
	],
	regulationMark: "I",
	rarity: "Promo",
}

export default card
