import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "ハプウ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を上から6枚見て、その中にあるカードを2枚、手札に加える。残りのカードはトラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564690,
				tcgplayer: 596358,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
}

export default card
