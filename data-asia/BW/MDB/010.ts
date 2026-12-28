import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "エモンガ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "森の 木の上で 暮らす。 マントのような 膜の 内側を 放電 させながら 滑空する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを2枚選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "バチバチ" },
			damage: 20,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604796,
				cardmarket: 568205,
			},
		},
	],
	rarity: "None",
	dexId: [587],
}

export default card
