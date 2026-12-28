import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "チョンチー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "プラスと マイナスの 電気を 触手の 先から 流す。 敵を 感電させてしまうのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エレキとばし" },
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568903 },
		},
	],
	rarity: "None",
	dexId: [170],
}

export default card
