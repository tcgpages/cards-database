import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ウツギ博士のレクチャー" },
	illustrator: "Hideki Ishikawa",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札にある、HPが「60」以下のポケモンを3枚まで、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 598327,
				cardmarket: 469809,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
}

export default card
