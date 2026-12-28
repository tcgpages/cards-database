import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "タマタマ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "タマタマだけに つたわる テレパシーを だしあっているので どんなときでも 6ひき あつまれる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくたまなげ" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテ×10ダメージ。" },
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
				cardmarket: 670033,
				tcgplayer: 608275,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670033 },
		},
	],
	rarity: "Common",
	dexId: [102],
}

export default card
