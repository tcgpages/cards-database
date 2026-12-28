import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ダイケンキ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "前脚の よろいの 一部が 大きな 剣に なっている。 ほえる だけで 敵を 威圧する。" },
	stage: "Stage2",
	evolveFrom: { ja: "フタチマル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "シェルアーマー" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ハイドロポンプ" },
			damage: "70+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569929,
				tcgplayer: 600879,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 569929,
				tcgplayer: 600879,
			},
		},
	],
	rarity: "Rare",
	dexId: [503],
}

export default card
