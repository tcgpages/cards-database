import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "アリアドス" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "えものの からだに いとを つけて わざと にがす。いとを たどれば なかまごと つかまえられるからだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "イトマル" },
	level: 32,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "べたつき" },
			effect: { ja: "おたがいのポケモン全員（アリアドスはのぞく）のにげるエネルギーは、それぞれ1個ぶんずつ多くなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "うざいはり" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。ウラなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699003,
				tcgplayer: 605820,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699003,
				tcgplayer: 605820,
			},
		},
	],
	rarity: "Rare",
	dexId: [168],
}

export default card
