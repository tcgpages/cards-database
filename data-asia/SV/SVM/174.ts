import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "マツバの確信" },
	illustrator: "GIDORA",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分の手札を1枚トラッシュしなければ使えない。\n相手のベンチポケモンの数ぶん、自分の山札を引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801417,
				tcgplayer: 630328,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
}

export default card
