import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "クルマユ" },
	illustrator: "otumami",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "クルマユの 住む 森は 草木が よく 育つ。 クルマユが 落ち葉を 栄養分に 変えているのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "クルミル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "はっぱのおくるみ" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "むしくい" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598430,
				cardmarket: 471399,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [541],
}

export default card
