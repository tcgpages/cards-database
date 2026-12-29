import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ジュペッタ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "強い おん念が ぬいぐるみを ポケモンに 変えた。 口を 開けると のろいの エネルギーが 逃げていく。" },
	stage: "Stage1",
	evolveFrom: { ja: "カゲボウズ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "どうぐかくし" },
			effect: { ja: "このポケモンがいるかぎり、おたがいの場の「ポケモンのどうぐ」の効果は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコショット" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563636,
				tcgplayer: 603811,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563636,
				tcgplayer: 603811,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [354],
}

export default card
