import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "そらをとぶピカチュウ" },
	illustrator: "Toshinao Aoki",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "そらをとぶ ことに よって みずからの じゃくてんを こくふくした ピカチュウだ。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "でんきショック" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "そらをとぶ" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678170 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678170 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [25],
}

export default card
