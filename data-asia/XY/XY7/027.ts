import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "デンリュウEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "サンダーロッド" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から4枚見て、その中の雷エネルギーを好きなだけ選び、このポケモンにつける。残りのカードは山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "スパーキングテール" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、弱点・抵抗力と、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563539 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563539 },
		},
	],
	rarity: "Double rare",
	dexId: [181],
}

export default card
