import { Card } from "../../../interfaces"
import Set from "../GBR"

const card: Card = {
	set: Set,
	name: { ja: "チルット" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "自分も まわりも きれいでないと 落ち着かない 性格の ポケモン。 汚れを見つけると 羽でふき取る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604867,
				cardmarket: 568965,
			},
		},
	],
	rarity: "None",
	dexId: [333],
}

export default card
