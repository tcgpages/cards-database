import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "しあわせタマゴ" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Tool",

	effect: { ja: "このカードをつけているポケモンが、相手のポケモンからワザのダメージを受けてきぜつしたとき、自分の手札が7枚になるように、山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482214,
				tcgplayer: 595011,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
