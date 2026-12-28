import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "メガヤンマ" },
	illustrator: "Uta",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "６本の 脚で 大人を 抱えて 楽々と 飛ぶ ことが できる。 尻尾の 羽で バランスを とる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤンヤンマ" },

	attacks: [
		{
			name: { ja: "とんぼがえり" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "カッターウインド" },
			damage: 130,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571989 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [469],
}

export default card
