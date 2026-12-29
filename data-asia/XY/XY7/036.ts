import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "フーパEX" },
	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 170,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "バンデットリング" },
			effect: {
				ja: "この特性は、このカードを手札からベンチに出したとき、1回使える。自分の山札から「ポケモンEX」（「フーパEX」をのぞく）を3枚まで選び、相手に見せてから、手札に加える。そして山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "いじげんラッシュ" },
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "このポケモンについているエネルギーを2個トラッシュし、相手のポケモン1匹に、100ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563548 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563548 },
		},
	],
	rarity: "Double rare",
	dexId: [720],
}

export default card
