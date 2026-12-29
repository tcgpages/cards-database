import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ヌメルゴン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 150,
	types: ["Dragon"],

	description: { ja: "人懐っこい ドラゴンポケモン。 大好きな トレーナーに 抱き着いて 粘液で ヌルヌルにしてしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヌメイル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ぬめぬめさいせい" },
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。その後、このポケモンのHPを「60」回復する。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヘビーホイップ" },
			damage: "80+",
			cost: ["Water", "Fairy", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564363,
				tcgplayer: 603357,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564363 },
		},
	],
	rarity: "Rare",
	dexId: [706],
}

export default card
