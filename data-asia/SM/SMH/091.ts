import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ゼルネアスGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Fairy"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "かけぬける" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "オーロラホーン" },
			damage: 120,
			cost: ["Fairy", "Fairy", "Colorless"],
		},
		{
			name: { ja: "サンクチュアリGX" },
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "自分のポケモン全員にのっているダメカンをすべて、相手のバトルポケモンにのせ替える。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564969 },
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [716],
}

export default card
