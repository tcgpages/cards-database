import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "リザードン" },
	illustrator: "Framestore",
	category: "Pokemon",
	hp: 180,
	types: ["Fire"],

	description: { ja: "口から 灼熱の 炎を 吐き出すとき 尻尾の 先は より 赤く 激しく 燃え上がる。" },
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 70,
			cost: ["Fire", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ワイルドタックル" },
			damage: 180,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596445 },
		},
	],
	regulationMark: "C",
	rarity: "Uncommon",
	dexId: [6],
}

export default card
