import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ルクシオ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "いっぱつで きぜつさせるほどの でんりゅうを ツメから ながす。すうひきの グループで くらす。" },
	stage: "Stage1",
	evolveFrom: { ja: "コリンク" },
	level: 19,

	attacks: [
		{
			name: { ja: "ツメをだす" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "かみなりのキバ" },
			damage: 30,
			cost: ["Lightning", "Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [404],
}

export default card
