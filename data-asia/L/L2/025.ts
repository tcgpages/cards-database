import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ムウマ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "いきなり うしろがみに かみつき ひっぱっては ひとの おどろく すがたをみて よろこんでいる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つぶやく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "どっちもドロー" },
			cost: ["Psychic"],
			effect: { ja: "おたがいのプレイヤーは、それぞれの山札からカードを3枚引く。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669025,
				tcgplayer: 608819,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669025 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669025 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669025 },
		},
	],
	rarity: "Common",
	dexId: [200],
}

export default card
