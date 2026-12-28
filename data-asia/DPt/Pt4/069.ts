import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "タツベイ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",
	level: 15,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "バリアスター" },
			effect: { ja: "このポケモンにエネルギーがついているなら、このポケモンの弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "りゅうのいかり" },
			damage: 40,
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、1回でもウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676219 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676219 },
		},
	],
	rarity: "Common",
	dexId: [371],
}

export default card
