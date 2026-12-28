import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ゲンシカイオーガEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 240,
	types: ["Water"],
	stage: "MEGA",
	evolveFrom: { ja: "カイオーガEX" },
	suffix: "EX",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）マックス" },
			effect: { ja: "このポケモンになったとき、このポケモンのHPをすべて回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "タイダルストーム" },
			damage: 150,
			cost: ["Water", "Water", "Water", "Colorless"],
			effect: {
				ja: "このポケモンについているエネルギーを2個選び、自分のベンチポケモン1匹につけ替える。相手のベンチの「ポケモンEX」全員にも、それぞれ30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］",
			},
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563605 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563605 },
		},
	],
	rarity: "Secret Rare",
	dexId: [382],
}

export default card
