import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ヌケニン" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 30,
	types: ["Grass"],

	description: { ja: "ツチニンが 進化する ときに いつの間にか モンスターボールに 入っている 不思議な ポケモンだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ツチニン" },

	attacks: [
		{
			name: { ja: "カースレイン" },
			cost: ["Grass"],
			effect: { ja: "相手のポケモン全員に、ダメカンをそれぞれ1個ずつのせる。このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "はかないさけび" },
			damage: "50×",
			cost: ["Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×50ダメージ。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563620,
				tcgplayer: 603862,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563620 },
		},
	],
	rarity: "Uncommon",
	dexId: [292],
}

export default card
