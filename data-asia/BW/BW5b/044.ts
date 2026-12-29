import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "チルット" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "自分も まわりも きれいでないと 落ち着かない 性格の ポケモン。 汚れを見つけると 羽でふき取る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "うたう" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "つつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569118,
				tcgplayer: 601512,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569118 },
		},
	],
	rarity: "Common",
	dexId: [333],
}

export default card
