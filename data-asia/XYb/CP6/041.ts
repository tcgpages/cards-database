import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ニドラン♂" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "耳が 大きく 遠くの 音を 聞くとき はばたく様に 動く。 怒ると 毒バリを だす。" },
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "にどづき" },
			damage: "10×",
			cost: ["Psychic"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージ。" },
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
				cardmarket: 562497,
				tcgplayer: 606134,
			},
		},
	],
	rarity: "Common",
	dexId: [32],
}

export default card
