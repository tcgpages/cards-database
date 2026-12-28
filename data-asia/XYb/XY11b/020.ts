import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ニドラン♂" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "耳が 大きく 遠くの 音を 聞くとき はばたくように 動く。 怒ると 毒針を 出す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つれだす" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から「二ドラン♀」を1枚選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "つつく" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562579,
				tcgplayer: 603300,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562579,
				tcgplayer: 603300,
			},
		},
	],
	rarity: "Common",
	dexId: [32],
}

export default card
