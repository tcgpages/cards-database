import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "ランダムレシーバー" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から1枚ずつオモテにして、最初に出たサポートを、相手に見せてから手札に加える。その後、オモテにしたカードをすべて山札にもどし、山札を切る。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562905,
				tcgplayer: 605415,
			},
		},
	],
	rarity: "None",
}

export default card
