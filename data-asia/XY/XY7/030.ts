import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "アンノーン" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "古代文明の 文字に 似ている。 文字が 先か アンノーンが 先か 世界の 七不思議の ひとつ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "おきてがみ" },
			effect: {
				ja: "この特性は、自分の番に1回、このポケモンがベンチにいるなら使えて、使ったなら、このポケモンと、ついているカードをすべてトラッシュする（きぜつにはならない）。自分の山札を1枚引く。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 10,
			cost: ["Colorless"],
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
				cardmarket: 563542,
				tcgplayer: 603985,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563542,
				tcgplayer: 603985,
			},
		},
	],
	rarity: "Common",
	dexId: [201],
}

export default card
