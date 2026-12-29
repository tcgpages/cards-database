import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ヨマワル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",
	level: 18,

	attacks: [
		{
			name: { ja: "かぞえうた" },
			cost: [],
			effect: { ja: "自分にダメージカウンターを3個までのせる。その後、自分にのせたダメージカウンターと同じ数のダメージカウンターを、相手にのせる。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Psychic"],
		},
		{
			name: { ja: "ナイトバインド" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、相手プレイヤーは、手札からエネルギーを出して、バトルポケモンにつけられない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690598 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 690598 },
		},
	],
	rarity: "Common",
	dexId: [355],
}

export default card
