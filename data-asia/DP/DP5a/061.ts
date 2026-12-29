import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ポケトレ" },
	illustrator: "Kazuaki Aihara",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分の山札のカードを上から5枚見て、その中の「ポケモン」を好きなだけ選び、相手プレイヤーに見せてから、手札に加える。その後、残りのカードを山札にもどし、山札を切る。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698510,
				tcgplayer: 606918,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698510,
				tcgplayer: 606918,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
