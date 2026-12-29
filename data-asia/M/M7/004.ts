import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ヤンヤンマ" },
	illustrator: "nisimono",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "大きな 目玉は 動かさなくても あらゆる 方向を 見渡せるので 敵や エサも すぐ 見つけられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Grass"],
		},
		{
			name: { ja: "かぜおこし" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735169 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [193],
}

export default card
