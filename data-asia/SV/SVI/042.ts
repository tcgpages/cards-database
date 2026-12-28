import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ブロロン" },
	illustrator: "Shiburingaru",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "鋼の 体が 本体。 岩に 張りつき その成分を エネルギーに 変えて 活動する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761062 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [965],
}

export default card
