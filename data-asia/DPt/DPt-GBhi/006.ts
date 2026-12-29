import { Card } from "../../../interfaces"
import Set from "../DPt-GBhi"

const card: Card = {
	set: Set,
	name: { ja: "コリンク" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "からだを うごかすたびに きんにくが のびちぢみして でんきが うまれる。 ピンチになると からだが かがやく。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678464 },
		},
	],
	rarity: "None",
	dexId: [403],
}

export default card
