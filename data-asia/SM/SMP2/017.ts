import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツーGX" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 190,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "テレキネシス" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、50ダメージ。このワザのダメージは弱点・抵抗力を計算しない。" },
		},
		{
			name: { ja: "しはいのはどう" },
			damage: 120,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "サイキックノヴァGX" },
			damage: 180,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンはワザのダメージを受けない。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596456 },
		},
	],
	regulationMark: "C",
	rarity: "Double rare",
	dexId: [150],
}

export default card
