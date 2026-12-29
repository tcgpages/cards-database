import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "シュバルゴ" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "チョボマキの 殻を 奪って 完全武装。 ガラル地方では 非常に 人気が 高い。" },
	stage: "Stage1",
	evolveFrom: { ja: "カブルモ" },

	attacks: [
		{
			name: { ja: "れんぞくぎり" },
			damage: "10+",
			cost: ["Metal"],
			effect: { ja: "コインを3回投げる。オモテが1回なら、20ダメージ追加。オモテが2回なら、70ダメージ追加。すべてオモテなら、140ダメージ追加。" },
		},
		{
			name: { ja: "シェルアタック" },
			damage: 60,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570328 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [589],
}

export default card
