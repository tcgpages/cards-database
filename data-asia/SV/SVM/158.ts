import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "チリ" },
	illustrator: "GIDORA",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を上から4枚見て、その中からカードを2枚選び、手札に加える。残りのカードはすべてウラにして切り、山札の下にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801401,
				tcgplayer: 630312,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
