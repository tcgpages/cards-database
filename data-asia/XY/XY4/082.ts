import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ジャミングネット（フレア団ハイパーギア）" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "このポケモンのどうぐは、相手のポケモンEXにつけて使う。ポケモン1匹につき1枚だけつけられ、つけたままにする。\nこのカードをつけているポケモンが使うワザの、相手のポケモンへのダメージは、すべて「-20」される。\n［このカードがポケモンからはがれたら、このカードを持ち主のトラッシュにおく。］",
	},

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564040,
				tcgplayer: 603587,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564040 },
		},
	],
	rarity: "Rare",
}

export default card
