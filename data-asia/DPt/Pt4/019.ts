import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ポニータ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],
	stage: "Basic",
	level: 17,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "バリアスター" },
			effect: { ja: "このポケモンにエネルギーがついているなら、このポケモンの弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "あおいほのお" },
			damage: 50,
			cost: ["Fire", "Fire"],
			effect: { ja: "自分の炎エネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676152 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676152 },
		},
	],
	rarity: "Common",
	dexId: [77],
}

export default card
