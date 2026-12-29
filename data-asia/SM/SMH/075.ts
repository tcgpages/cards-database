import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "イベルタルGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "せいきをすいとる" },
			damage: 20,
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "イビルソニック" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは弱点・抵抗力を計算しない。" },
		},
		{
			name: { ja: "デスカウントGX" },
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンにダメカンが4個のっているなら、そのポケモンをきぜつさせる。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564953 },
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [717],
}

export default card
