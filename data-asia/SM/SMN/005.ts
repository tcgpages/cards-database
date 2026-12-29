import { Card } from "../../../interfaces"
import Set from "../SMN"

const card: Card = {
	set: Set,
	name: { ja: "ダートじてんしゃ" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から2枚見て、どちらか1枚を手札に加える。残りのカードはトラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564750,
				tcgplayer: 596537,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
}

export default card
