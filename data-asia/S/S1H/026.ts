import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "サワムラー" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "脚が 自由に 伸び縮みして 遠く 離れている 場合でも 相手を 蹴り上げることが できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ローキック" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "れんけいアタック" },
			damage: "80+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "自分のベンチに「エビワラー」がいるなら、80ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568459 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [106],
}

export default card
