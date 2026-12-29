import { Card } from "../../../interfaces"
import Set from "../MPS"

const card: Card = {
	set: Set,
	name: { ja: "時を超えたセレビィ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "ときをわたる ちからをもつ。もりのまもりがみと よばれる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いやしのすず" },
			cost: ["Grass"],
			effect: { ja: "自分のポケモン全員から、ダメージカウンターをそれぞれ2個ずつとる。" },
		},
		{
			name: { ja: "ひみつのちから" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "場に相手の「スタジアム」があるなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 566544 },
		},
	],
	rarity: "None",
	dexId: [251],
}

export default card
