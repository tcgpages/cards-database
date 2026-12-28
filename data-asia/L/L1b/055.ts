import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "カモネギ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "ひじょうしょくの クキを たべると いちもくさんに かけだして ほかの クキを さがしにいく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からカードを2枚引く。" },
		},
		{
			name: { ja: "スピンターン" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670048,
				tcgplayer: 608290,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670048 },
		},
	],
	rarity: "Rare",
	dexId: [83],
}

export default card
