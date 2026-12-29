import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ゾロアーク" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "相手を 化かす ことで 群れの 安全を 守ってきた ポケモン。 仲間同士の 結束が 固い。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゾロア" },

	attacks: [
		{
			name: { ja: "ビートダウン" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の場にいる悪ポケモンの数×20ダメージ。" },
		},
		{
			name: { ja: "ダークラッシュ" },
			damage: "20×",
			cost: ["Darkness", "Darkness"],
			effect: { ja: "このポケモンにのっているダメカンの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 569282 },
		},
	],
	rarity: "Rare",
	dexId: [571],
}

export default card
