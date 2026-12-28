import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "パワフルスパーク" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の場のポケモンについている雷エネルギーの数×20ダメージ追加。" },
		},
		{
			name: { ja: "かみなり" },
			damage: 160,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
		{
			name: { ja: "ボルテールGX" },
			damage: 120,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "相手のバトルポケモンをマヒにする。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564911 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [26],
}

export default card
