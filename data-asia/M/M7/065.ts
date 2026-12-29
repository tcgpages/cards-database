import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "フカマル" },
	illustrator: "Bun Toujo",
	category: "Pokemon",
	hp: 70,
	types: ["Dragon"],

	description: { ja: "洞窟の 小さな 横穴を ねぐらにする。 獲物が 近づくと 素早く 飛び出して 捕まえる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "りゅうのはどう" },
			damage: 40,
			cost: ["Water", "Fighting"],
			effect: { ja: "自分の山札を上から1枚トラッシュする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735230 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [443],
}

export default card
