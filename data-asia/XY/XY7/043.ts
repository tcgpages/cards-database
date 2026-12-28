import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "メガバンギラスEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 240,
	types: ["Darkness"],
	stage: "MEGA",
	evolveFrom: { ja: "バンギラスEX" },
	suffix: "EX",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）ダブル" },
			effect: { ja: "このポケモンは、「ポケモンのどうぐ」を2枚までつけられる。" },
		},
	],

	attacks: [
		{
			name: { ja: "デストロイヤーキング" },
			damage: "110+",
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563555,
				tcgplayer: 603980,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563555 },
		},
	],
	rarity: "Double rare",
	dexId: [248],
}

export default card
