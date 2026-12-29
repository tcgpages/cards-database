import { Card } from "../../../interfaces"
import Set from "../SMN"

const card: Card = {
	set: Set,
	name: { ja: "火打石" },
	illustrator: "Eske Yoshinob",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードは、自分の手札を2枚トラッシュしなければ使えない。\n自分の山札にある炎エネルギーを4枚まで、相手に見せてから、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564754,
				tcgplayer: 596553,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
