import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ニューラ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "どうもうな せいかく。 おやの ポッポを おいはらい すに のこされた タマゴをたべる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテ×10ダメージ。" },
		},
		{
			name: { ja: "ふくろだたき" },
			damage: "20×",
			cost: ["Darkness", "Darkness"],
			effect: { ja: "自分の場のポケモンの数ぶんコインを投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669042,
				tcgplayer: 608834,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669042 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669042 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669042 },
		},
	],
	rarity: "Common",
	dexId: [215],
}

export default card
