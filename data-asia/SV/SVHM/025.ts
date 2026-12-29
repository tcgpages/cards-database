import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHM"

const card: Card = {
	set: localSets.ja,
	name: { ja: "テクノレーダー" },
	illustrator: "inose yukie",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "このカードは、自分の手札を1枚トラッシュしなければ使えない。\n自分の山札から「未来」のポケモンを2枚まで選び、相手に見せて、手札に加える。そして山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752343,
				tcgplayer: 588772,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
