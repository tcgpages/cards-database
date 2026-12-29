import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ネズ" },
	illustrator: "kirisAki",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札から悪ポケモンとエネルギーを1枚ずつ選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568821 },
		},
	],
	regulationMark: "D",
	rarity: "Hyper rare",
}

export default card
