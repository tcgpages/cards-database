import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "タケシのスカウト" },
	illustrator: "Teeziro",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札からたねポケモンを2枚まで、または進化ポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 733479 },
		},
	],
	regulationMark: "I",
	rarity: "Promo",
}

export default card
