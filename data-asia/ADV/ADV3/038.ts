import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "カイリューex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ハクリュー" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ドラゴンウェーブ" },
			damage: 70,
			cost: ["Water", "Lightning"],
			effect: { ja: "自分の水エネルギーと雷エネルギーを、それぞれ1個ずつトラッシュする。" },
		},
		{
			name: { ja: "きょだいなしっぽ" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗する。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784358 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784358 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [149],
}

export default card
