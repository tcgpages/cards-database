import { Card } from "../../../interfaces"
import Set from "../PtS"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "でんげきは １０まんボルト。 じぶんの なんばいも おおきい あいてを いちげきで きぜつさせる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },
	level: 39,

	attacks: [
		{
			name: { ja: "たたきつける" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×30ダメージ。" },
		},
		{
			name: { ja: "ハイボルト" },
			damage: 60,
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "この番に、自分が「ピカチュウ」から進化していたなら、このワザのダメージは「100」になる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 676448 },
		},
	],
	rarity: "None",
	dexId: [26],
}

export default card
