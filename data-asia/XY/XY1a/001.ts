import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "フシギバナEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Grass"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "どくのこな" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "ジャングルハンマー" },
			damage: 90,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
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
				cardmarket: 564491,
				tcgplayer: 603079,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564491,
				tcgplayer: 603079,
			},
		},
	],
	rarity: "Double rare",
	dexId: [3],
}

export default card
