import { Card } from "../../../interfaces"
import Set from "../SME"

const card: Card = {
	set: Set,
	name: { ja: "ソルガレオGX" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 250,
	types: ["Metal"],
	stage: "Stage2",
	evolveFrom: { ja: "コスモウム" },
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "かがやくたてがみ" },
			effect: { ja: "このポケモンがいるかぎり、自分のポケモン全員の弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ターボストライク" },
			damage: 120,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュにある基本エネルギーを2枚、ベンチポケモン1匹につける。" },
		},
		{
			name: { ja: "プロミネンスGX" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のポケモン全員のHPを、すべて回復する。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 565078 },
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [791],
}

export default card
