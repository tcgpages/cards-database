import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "クイックボール" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "自分の山札の上からカードを1枚ずつオモテにして、最初に出たポケモンを、相手プレイヤーに見せてから、手札に加える。その後、オモテにしたカードをすべて山札にもどし、山札を切る。",
	},

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699106,
				tcgplayer: 605856,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			subtype: "no-rarity",
			thirdParty: { cardmarket: 699106 },
		},
		{
			type: "normal",
			subtype: "no-rarity",
			thirdParty: { cardmarket: 699106 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699106,
				tcgplayer: 605856,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
