import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ブラッキー" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "月の 波動を 体に 浴びると 輪っか模様が ほのかに 輝き 不思議な 力に 目覚めるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "シャドードレイン" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "スラッシュダウン" },
			damage: 80,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「スラッシュダウン」を使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 569275 },
		},
	],
	rarity: "Uncommon",
	dexId: [197],
}

export default card
