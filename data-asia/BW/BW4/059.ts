import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ヨーテリー" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "顔を おおう 長い 毛は 優れた レーダー。 周囲の 様子を 敏感に 察知する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "とっしん" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569292,
				tcgplayer: 601401,
			},
		},
	],
	rarity: "Common",
	dexId: [506],
}

export default card
