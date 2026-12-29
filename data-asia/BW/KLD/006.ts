import { Card } from "../../../interfaces"
import Set from "../KLD"

const card: Card = {
	set: Set,
	name: { ja: "バルジーナ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "骨を 拾い 集めて 巣作り。 弱った 獲物を 脚で つかみ 骨の 巣まで 軽々と 運ぶ。" },
	stage: "Stage1",
	evolveFrom: { ja: "バルチャイ" },

	attacks: [
		{
			name: { ja: "かぜおこし" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
		},
		{
			name: { ja: "デュアルカッター" },
			damage: "80×",
			cost: ["Darkness", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604846,
				cardmarket: 568945,
			},
		},
	],
	rarity: "None",
	dexId: [630],
}

export default card
