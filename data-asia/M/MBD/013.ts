import { Card } from "../../../interfaces"
import Set from "../MBD"

const card: Card = {
	set: Set,
	name: { ja: "メガシグナル" },
	illustrator: "inose yukie",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札から「メガシンカex」を1枚選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 660158 },
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
