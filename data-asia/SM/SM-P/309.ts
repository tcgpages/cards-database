import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "クワガノン" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 150,
	types: ["Lightning"],

	description: { ja: "腹部に 発電 器官を 持つ。 大アゴに エネルギーを 集め 凄まじい 電撃を 放つ。" },
	stage: "Stage2",
	evolveFrom: { ja: "デンヂムシ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ステルスボディ" },
			effect: { ja: "場にスタジアムが出ているなら、このポケモンの弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "エレキほう" },
			damage: "120+",
			cost: ["Lightning", "Lightning", "Lightning", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについている雷エネルギーを、すべてトラッシュする。その場合、100ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598386,
				cardmarket: 470104,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [738],
}

export default card
