import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ブロロン" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "鋼の 体が 本体。 岩に 張りつき その成分を エネルギーに 変えて 活動する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふむ" },
			damage: 20,
			cost: ["Metal"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735225 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [965],
}

export default card
