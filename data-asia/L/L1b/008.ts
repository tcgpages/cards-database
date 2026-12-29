import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "メガニウム" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "メガニウムが はきだす いきには かれた くさきを よみがえらせる ちからが ひめられている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ベイリーフ" },

	attacks: [
		{
			name: { ja: "ねむりごな" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ジャイアントブルーム" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670001,
				tcgplayer: 608243,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670001,
				tcgplayer: 608314,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [154],
}

export default card
