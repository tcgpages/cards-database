import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHM"

const card: Card = {
	set: localSets.ja,
	name: { ja: "トレッキングシューズ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から1枚見て、そのカードを手札に加える。または、そのカードをトラッシュし、自分の山札を1枚引く。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752344,
				tcgplayer: 588773,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
