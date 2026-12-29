import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ウインディ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "りっぱな たてがみに みとれる ひとがいるほど どうどうとしている ちゅうごくの でんせつポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガーディ" },

	attacks: [
		{
			name: { ja: "するどいキバ" },
			damage: 50,
			cost: ["Fire", "Colorless"],
		},
		{
			name: { ja: "ほのおのたてがみ" },
			damage: 90,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669928,
				tcgplayer: 608016,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669928 },
		},
	],
	rarity: "Holo Rare",
	dexId: [59],
}

export default card
