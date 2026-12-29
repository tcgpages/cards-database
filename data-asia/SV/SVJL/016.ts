import { Card } from "../../../interfaces"
import Set from "../SVJL"

const card: Card = {
	set: Set,
	name: { ja: "シロナの覇気" },
	illustrator: "Megumi Mizutani",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札が5枚になるように、山札を引く。前の相手の番に、自分のポケモンがきぜつしていたなら、8枚になるように引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 770887,
				tcgplayer: 588637,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
