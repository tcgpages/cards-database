import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "マリルリ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "かわや みずうみに せいそくする。みずの なかでは からだの いろと もようが てきの めを あざむく。" },
	stage: "Stage1",
	evolveFrom: { ja: "マリル" },
	level: 35,

	attacks: [
		{
			name: { ja: "まるくなる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザによるダメージを受けない。" },
		},
		{
			name: { ja: "バブルポンプ" },
			damage: "40+",
			cost: ["Water", "Water"],
			effect: { ja: "自分のエネルギーが3個以上なら、20ダメージを追加。自分の進化前に「ルリリ」のカードがあるなら、コインを1回投げ、オモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [184],
}

export default card
