import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "ゼルネアスEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Fairy"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ブレイクスルー" },
			damage: 60,
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹選び、そのポケモンにも30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ブラストX" },
			damage: 140,
			cost: ["Fairy", "Fairy", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「ブラストX」を使えない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594640 },
		},
	],
	rarity: "Classic Collection",
	dexId: [716],
}

export default card
