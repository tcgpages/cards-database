import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "センリ" },
	illustrator: "Hideki Ishikawa",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。相手のバトルポケモンが「ポケモンex」なら、さらに2枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801399,
				tcgplayer: 630310,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
