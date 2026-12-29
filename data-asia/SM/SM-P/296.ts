import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "フウとラン" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "このカードは、2つの効果から1つを選んで使う。\n◆自分の手札をすべて山札にもどして切る。その後、山札を5枚引く。\n◆自分のバトルポケモンをベンチポケモンと入れ替える。",
	},

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 598373,
				cardmarket: 470039,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
