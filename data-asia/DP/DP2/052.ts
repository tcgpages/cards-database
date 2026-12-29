import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "コリンク" },
	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "プラズマ" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュの雷エネルギーを1枚、自分につける。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699046 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699046,
				tcgplayer: 605799,
			},
		},
	],
	rarity: "Common",
	dexId: [403],
}

export default card
