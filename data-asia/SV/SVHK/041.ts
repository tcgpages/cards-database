import { Card } from "../../../interfaces"
import { localized as localSets } from "../SVHK"

const card: Card = {
	set: localSets.ja,
	name: { ja: "ナタネの活気" },
	illustrator: "Yuu Nishida",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。その後、自分の手札から草エネルギーを2枚まで選び、ベンチポケモン1匹につける。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752292,
				tcgplayer: 588737,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export default card
