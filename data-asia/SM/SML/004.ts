import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ストライク" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "鋭い ２つの カマは 単なる 武器では ない。 器用に 操り 獲物を さばいて 食らうのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: { ja: "するどいカマ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564698 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [123],
}

export default card
