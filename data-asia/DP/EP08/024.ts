import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "でんげきは １０まんボルト。じぶんの なんばいも おおきい あいてを いちげきで きぜつさせる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },
	level: "37",

	attacks: [
		{
			name: { ja: "こうそくいどう" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "10まんボルト" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "自分のエネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 690705 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690705 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 609375 },
		},
	],
	rarity: "None",
	dexId: [26],
}

export default card
