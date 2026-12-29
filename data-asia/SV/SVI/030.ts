import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "チャーレム" },
	illustrator: "Fujimoto Gold",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "ダンスのような 優雅な 動きで 攻撃を かわして 強烈な 一撃を 相手に お見舞いする。" },
	stage: "Stage1",
	evolveFrom: { ja: "アサナン" },

	attacks: [
		{
			name: { ja: "ダブルスマッシュ" },
			damage: "40×",
			cost: ["Fighting"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761050,
				tcgplayer: 593392,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [308],
}

export default card
