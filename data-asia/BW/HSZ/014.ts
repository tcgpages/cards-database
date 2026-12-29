import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "ビリリダマ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "モンスターボールに そっくり。 間違って 触ると 感電したり ときには 爆発するので 危険。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "バチバチ" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568901 },
		},
	],
	rarity: "None",
	dexId: [100],
}

export default card
