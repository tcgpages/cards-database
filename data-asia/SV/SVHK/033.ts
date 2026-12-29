import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHK"

const card: Card = {
	set: localSets.ja,
	name: { ja: "ロストスイーパー" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "このカードは、自分の手札を1枚、ロストゾーンに置かなければ使えない。\nおたがいの場のポケモンについている「ポケモンのどうぐ」と場に出ている「スタジアム」の中から1枚選び、ロストゾーンに置く。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752284,
				tcgplayer: 588728,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
