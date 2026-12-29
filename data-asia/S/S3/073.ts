import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ダイオウドウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 190,
	types: ["Metal"],

	description: { ja: "緑の皮膚は 水にも 強い。 昔 ほかの土地から やってきて 人と いっしょに 働いた。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゾウドウ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "こうきんスキン" },
			effect: { ja: "このポケモンは特殊状態にならない。" },
		},
	],

	attacks: [
		{
			name: { ja: "リベンジスタンプ" },
			damage: "120+",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモンにダメカンがのっているなら、120ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568779 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [879],
}

export default card
