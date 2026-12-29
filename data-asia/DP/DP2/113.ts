import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ダークボール" },
	illustrator: "Ryo Ueda",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札の下からカードを7枚見て、ポケモンを1枚選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699107,
				tcgplayer: 605850,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			subtype: "no-rarity",
			thirdParty: { cardmarket: 699107 },
		},
		{
			type: "normal",
			subtype: "no-rarity",
			thirdParty: { cardmarket: 699107 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699107,
				tcgplayer: 605850,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
