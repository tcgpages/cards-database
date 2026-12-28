import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "コソクムシ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "腐ったものや ゴミでも なんでも 食べまわる 自然の 掃除屋。 巣の まわりは いつも きれい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かじってにげる" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570282 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [767],
}

export default card
