import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "シシコ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "強くなるため 群れを 離れて １匹で 生活するようになる。 血気盛んで ケンカっ早い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびかかる" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562626,
				tcgplayer: 603232,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562626 },
		},
	],
	rarity: "Common",
	dexId: [667],
}

export default card
