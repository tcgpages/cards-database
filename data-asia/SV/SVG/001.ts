import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "フシギダネ" },
	illustrator: "Yuu Nishida",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "生まれて しばらくの あいだ 背中の タネに つまった 栄養を とって 育つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "やどりぎのタネ" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744964,
				tcgplayer: 589023,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [1],
}

export default card
