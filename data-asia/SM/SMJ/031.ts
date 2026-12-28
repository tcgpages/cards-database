import { Card } from "../../../interfaces"
import Set from "../SMJ"

const card: Card = {
	set: Set,
	name: { ja: "マーマネ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "このカードは、自分の手札を2枚トラッシュしなければ使えない。\n自分の山札を4枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564836,
				tcgplayer: 596631,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
}

export default card
