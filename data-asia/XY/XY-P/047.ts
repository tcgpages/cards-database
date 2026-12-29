import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "イカサマコイン" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "この効果は、このカードをつけているポケモンのワザでコインを投げたとき、1回使える。そのコインの結果をすべてなくし、はじめからコインを投げなおす。（コインを投げなおす効果は、ほかのカードの効果もふくめ、自分の番ごとに1回だけしか使えない。）",
	},

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601952,
				cardmarket: 552934,
			},
		},
	],
	rarity: "Promo",
}

export default card
