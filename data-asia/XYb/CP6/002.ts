import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "メガフシギバナEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 230,
	types: ["Grass"],
	stage: "MEGA",
	evolveFrom: { ja: "フシギバナEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "クライシスバイン" },
			damage: 120,
			cost: ["Grass", "Grass", "Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562458,
				tcgplayer: 606166,
			},
		},
	],
	rarity: "Double rare",
	dexId: [3],
}

export default card
