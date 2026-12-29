import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "エンニュート" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "エンニュートは メスしか いない。 フェロモンガスを 発生させて オスの ヤトウモリを 魅了する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤトウモリ" },

	attacks: [
		{
			name: { ja: "やきこがす" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "ぐれんのほのお" },
			damage: 120,
			cost: ["Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568522 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [758],
}

export default card
