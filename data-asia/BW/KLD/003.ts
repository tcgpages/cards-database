import { Card } from "../../../interfaces"
import Set from "../KLD"

const card: Card = {
	set: Set,
	name: { ja: "フリージオ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "雪雲の 中で 生まれた。 氷の 結晶で できた 鎖で 獲物を 捕まえる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アイスエッジ" },
			damage: "20+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604844,
				cardmarket: 568942,
			},
		},
	],
	rarity: "None",
	dexId: [615],
}

export default card
