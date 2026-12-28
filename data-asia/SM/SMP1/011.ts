import { Card } from "../../../interfaces"
import Set from "../SMP1"

const card: Card = {
	set: Set,
	name: { ja: "ツツケラ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "秒間１６連打 で 木を 突き 穴を ほる。 開けた 穴は 餌を 仕舞う 貯蔵庫や 巣に 使う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きゅうこうか" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565132 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [731],
}

export default card
