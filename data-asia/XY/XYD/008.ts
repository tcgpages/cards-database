import { Card } from "../../../interfaces"
import Set from "../XYD"

const card: Card = {
	set: Set,
	name: { ja: "ダートじてんしゃ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から2枚見て、どちらか1枚を選び、手札に加える。残りのカードはトラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563708,
				tcgplayer: 605180,
			},
		},
	],
	rarity: "None",
}

export default card
