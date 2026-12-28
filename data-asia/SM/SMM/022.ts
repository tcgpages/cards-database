import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "ミステリートレジャー" },
	illustrator: "Eske Yoshinob",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードは、自分の手札を1枚トラッシュしなければ使えない。\n自分の山札にある超または竜ポケモンを1枚、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564685,
				tcgplayer: 596353,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
