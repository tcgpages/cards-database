import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "メガフーディンEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Psychic"],
	stage: "MEGA",
	evolveFrom: { ja: "フーディンEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ゼンフォース" },
			damage: "10+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563023,
				tcgplayer: 602965,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563023 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [65],
}

export default card
