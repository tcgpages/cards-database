import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "メガキャッチャー" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "相手のベンチのM進化ポケモンを1匹選び、バトルポケモンと入れ替える。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563010,
				tcgplayer: 602952,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563010 },
		},
	],
	rarity: "Uncommon",
}

export default card
