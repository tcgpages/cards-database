import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "クイックボール" },
	illustrator: "sadaji",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードは、自分の手札を1枚トラッシュしなければ使えない。\n自分の山札からたねポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568481 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
