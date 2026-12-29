import { Card } from "../../../interfaces"
import Set from "../PPD"

const card: Card = {
	set: Set,
	name: { ja: "プラズマ団のしたっぱ" },
	illustrator: "Yusuke Ohmura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札から「プラズマ団」のカードを1枚選び、トラッシュする。その後、自分の山札を4枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604935,
				cardmarket: 568190,
			},
		},
	],
	rarity: "None",
}

export default card
