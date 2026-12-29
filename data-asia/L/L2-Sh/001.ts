import { Card } from "../../../interfaces"
import Set from "../L2-Sh"

const card: Card = {
	set: Set,
	name: { ja: "ストライク" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "きれあじ するどい カマをつかって くさむらを きりすすむ。 あまりに はやい うごきで めがおいつかない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いあいぎり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "スラッシュダウン" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「スラッシュダウン」を使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669103 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669103 },
		},
	],
	rarity: "None",
	dexId: [123],
}

export default card
