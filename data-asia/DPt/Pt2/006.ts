import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ナエトルGL" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Basic",
	level: 20,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "しんりょく" },
			effect: { ja: "このポケモンの残りHPが「60」以下なら、このポケモンが使うワザの、バトルポケモンに与えるダメージは、すべて「+30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ギガドレイン" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手に与えたダメージぶんのダメージカウンターを、自分からとる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678086,
				tcgplayer: 607166,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678086,
				tcgplayer: 607166,
			},
		},
	],
	rarity: "Common",
	dexId: [387],
	suffix: "SP",
}

export default card
