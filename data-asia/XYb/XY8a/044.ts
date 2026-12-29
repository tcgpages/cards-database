import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ゼルネアス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Fairy"],

	description: { ja: "頭の ツノが 七色に 輝くとき 永遠の 命を 分け与えると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "レインボーフォース" },
			damage: "10+",
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモンのタイプの数×30ダメージを追加。" },
		},
		{
			name: { ja: "パワークリエイション" },
			damage: "80+",
			cost: ["Fairy", "Fairy", "Colorless", "Colorless"],
			effect: { ja: "この番、このポケモンのHPを回復していたなら、80ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563362,
				tcgplayer: 604056,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563362 },
		},
	],
	rarity: "Rare",
	dexId: [716],
}

export default card
