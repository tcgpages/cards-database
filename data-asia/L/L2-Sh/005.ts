import { Card } from "../../../interfaces"
import Set from "../L2-Sh"

const card: Card = {
	set: Set,
	name: { ja: "イワーク" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "からだを くねらせ よじらせ ちちゅうを ほりすすむ おとは はるか とおくまで なりひびく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふりまわす" },
			damage: "20+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669107 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669107,
				tcgplayer: 611125,
			},
		},
	],
	rarity: "None",
	dexId: [95],
}

export default card
