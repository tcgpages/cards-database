import { Card } from "../../../interfaces"
import Set from "../BKv"

const card: Card = {
	set: Set,
	name: { ja: "バスラオ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "赤と 青の バスラオは 仲が 悪いが なぜか 色の 違う 個体が 群れに 紛れ込んでいる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "みずとばし" },
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605031,
				cardmarket: 569807,
			},
		},
	],
	rarity: "None",
	dexId: [550],
}

export default card
