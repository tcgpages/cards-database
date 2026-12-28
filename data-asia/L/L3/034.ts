import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ニドラン♂" },
	illustrator: "match",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "おおきな みみを たてて まわりをさぐり きけんが せまると さきに こうげきを しかけてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "フェロモンどく" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "自分のベンチに「ニドラン♀」がいるなら、相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "つのでつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 668819,
				tcgplayer: 608410,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668819 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668819,
				tcgplayer: 608491,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668819 },
		},
	],
	rarity: "Common",
	dexId: [32],
}

export default card
