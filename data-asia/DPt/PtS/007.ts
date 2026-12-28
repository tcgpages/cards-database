import { Card } from "../../../interfaces"
import Set from "../PtS"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "ほっぺたの でんきぶくろから でんきを ピリピリ だしているときは あいてを けいかいしている あいず。" },
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "なきごえ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手が使うワザのダメージは、「-20」される。" },
		},
		{
			name: { ja: "まひまひ" },
			damage: 30,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "この番に、自分が「ピチュー」から進化していたなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676447,
				tcgplayer: 607939,
			},
		},
	],
	rarity: "None",
	dexId: [25],
}

export default card
