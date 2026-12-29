import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ヤヤコマ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "さえずる 声は 美しいが 縄張りに 入った 相手は 容赦しない 荒々しさだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 20,
			cost: ["Colorless"],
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
				cardmarket: 562664,
				tcgplayer: 603221,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562664,
				tcgplayer: 603221,
			},
		},
	],
	rarity: "Common",
	dexId: [661],
}

export default card
