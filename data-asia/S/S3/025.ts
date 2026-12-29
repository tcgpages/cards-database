import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ドヒドイデ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "ガラル地方の 冷たい 水温に 耐えるため 脚で ドームを つくり 内部を 体温で 温める。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒドイデ" },

	attacks: [
		{
			name: { ja: "じこさいせい" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。このポケモンのHPを、すべて回復する。" },
		},
		{
			name: { ja: "どくのムチ" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568730 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [748],
}

export default card
