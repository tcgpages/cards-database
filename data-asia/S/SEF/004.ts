import { Card } from "../../../interfaces"
import Set from "../SEF"

const card: Card = {
	set: Set,
	name: { ja: "メガヤンマ" },
	illustrator: "Souichirou Gunjima",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "６本の 脚で 大人を 抱えて 楽々と 飛ぶ ことが できる。 尻尾の 羽で バランスを とる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤンヤンマ" },

	attacks: [
		{
			name: { ja: "むしくい" },
			damage: 30,
			cost: ["Grass"],
		},
		{
			name: { ja: "きゅうこうか" },
			damage: 120,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523630,
				tcgplayer: 594307,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [469],
}

export default card
