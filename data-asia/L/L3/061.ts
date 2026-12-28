import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ベロリンガ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "ながい したは ねばねばした だえきで べっとり。 どんなものでも くっついて とても べんり。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ベロのムチ" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹に、30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668846,
				tcgplayer: 608437,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668846 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668846 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668846 },
		},
	],
	rarity: "Common",
	dexId: [108],
}

export default card
