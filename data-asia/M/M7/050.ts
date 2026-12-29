import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "れんげきウーラオス" },
	illustrator: "Taiga Kasai",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "ときに 激しく ときに 穏やかな 川の 流れから 格闘技の 型を 編みだしたと いわれている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダクマ" },

	attacks: [
		{
			name: { ja: "すいりゅうれんだ" },
			damage: 120,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: {
				ja: "のぞむなら、このポケモンについている水エネルギーを1個選び、トラッシュする。その場合、相手のベンチポケモン全員にも、それぞれ40ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			},
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735215 },
		},
	],
	regulationMark: "J",
	rarity: "Rare",
	dexId: [892],
}

export default card
