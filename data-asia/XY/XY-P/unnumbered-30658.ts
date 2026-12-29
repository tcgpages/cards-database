import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガアブソルEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Darkness"],
	stage: "MEGA",
	evolveFrom: { ja: "アブソルEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ディザスターウイング" },
			damage: "80+",
			cost: ["Darkness", "Darkness"],
			effect: { ja: "相手の山札を上から1枚トラッシュし、そのカードがトレーナーズなら、80ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [{ type: "holo" }],
	rarity: "Promo",
	dexId: [359],
}

export default card
