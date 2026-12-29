import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "オリーヴ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分の手札を2枚トラッシュしなければ使えない。\n相手の手札を見て、その中からトレーナーズを1枚選び、相手の山札の下にもどす。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482239,
				tcgplayer: 595016,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export default card
