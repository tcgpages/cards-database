import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "エビワラー" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "空気をも 切り裂く パンチ。 だが ３分間 攻撃すると ひと休み したくなるらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんけいビート" },
			damage: "20+",
			cost: ["Fighting"],
			effect: { ja: "自分のベンチに「サワムラー」がいるなら、20ダメージ追加。" },
		},
		{
			name: { ja: "マッハストレート" },
			damage: 60,
			cost: ["Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568458 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [107],
}

export default card
