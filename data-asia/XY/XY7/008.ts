import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "メガジュカインEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Grass"],
	stage: "MEGA",
	evolveFrom: { ja: "ジュカインEX" },
	suffix: "EX",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）ストップ" },
			effect: { ja: "このポケモンは、相手のポケモンからの特性の効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ジャギドセイバー" },
			damage: 100,
			cost: ["Grass", "Colorless"],
			effect: { ja: "のぞむなら、自分の手札から草エネルギーを2枚まで選び、ベンチポケモンに好きなようにつけてよい。その後、つけたポケモンのHPをすべて回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563520,
				tcgplayer: 603972,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563520 },
		},
	],
	rarity: "Double rare",
	dexId: [254],
}

export default card
