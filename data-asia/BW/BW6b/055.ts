import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ピーピーエイド" },
	illustrator: "Toyste Beach",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から1枚オモテにして、そのカードが基本エネルギーなら、自分のポケモンにつける。基本エネルギーでないなら、もとにもどす。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568503,
				tcgplayer: 601664,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568503,
				tcgplayer: 601664,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
