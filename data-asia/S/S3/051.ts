import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "イトマル" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "キバの 毒は さほど 強くないが 巣に かかって 動けない 獲物を 弱らせるには 充分。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶらさがる" },
			damage: 10,
			cost: ["Darkness"],
		},
		{
			name: { ja: "チクチクさす" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568757 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [167],
}

export default card
