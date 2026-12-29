import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガラグラージEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "MEGA",
	evolveFrom: { ja: "ラグラージEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ゴウワンインパクト" },
			damage: "130+",
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、30ダメージを追加してよい。その場合、おたがいの山札を上からそれぞれ3枚ずつトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [{ type: "holo" }],
	rarity: "Promo",
	dexId: [260],
}

export default card
