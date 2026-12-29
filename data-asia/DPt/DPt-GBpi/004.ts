import { Card } from "../../../interfaces"
import Set from "../DPt-GBpi"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Takao Unno",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "よわった なかまの ピカチュウに でんきをながし ショックをあたえて げんきを わけることも ある。" },
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "でんきショック" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678417 },
		},
		{ type: "holo" },
	],
	rarity: "None",
	dexId: [25],
}

export default card
