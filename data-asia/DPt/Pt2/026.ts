import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ユキメノコGL" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",
	level: 44,

	attacks: [
		{
			name: { ja: "ねむりにさそう" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。その後、新しく出てきたポケモンをねむりにする。" },
		},
		{
			name: { ja: "めざましビンタ" },
			damage: "30+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手が特殊状態なら、20ダメージを追加。その後、相手の特殊状態をすべて回復させる。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678106,
				tcgplayer: 607172,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678106 },
		},
	],
	rarity: "Holo Rare",
	dexId: [478],
	suffix: "SP",
}

export default card
