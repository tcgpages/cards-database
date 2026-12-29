import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ボーマンダex" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 160,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "コモルー" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ボルカニックフレイム" },
			damage: 150,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "自分の山札の上からカードを5枚トラッシュする。" },
		},
		{
			name: { ja: "ハイドロウェーブ" },
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "自分の水エネルギーをすべてトラッシュし、相手のベンチポケモン全員に、それぞれ30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Fire", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765756 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765756 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [373],
}

export default card
